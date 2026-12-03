import { expect, it } from "vitest";
import { Vector3 } from "three";
import { AIRFRAMES } from "../src/data/aircrafts";
import { ProceduralAircraft } from "../src/content/3d/AircraftFactory";
import { World } from "../src/simulation/World";
import { wingRefitProfile } from "../src/simulation/WingRefit";

it.each(AIRFRAMES)("joins the installed wing skins on both sides of $name", frame => {
  for (const hand of ["left","right"] as const) {
    const world = new World(frame,7,{showroom:true});
    const sign = hand === "left" ? -1 : 1;
    const ho = frame.geometryProfile === "ho229V2";
    // Opposite orders also exercise a later root insertion on Ho 229.
    const order = hand === "left" ? [...Array(5).fill("gun"),...Array(6).fill("engine")] :
      [...Array(6).fill("engine"),...Array(5).fill("gun")];
    for (const kind of order) {
      const id = ho ? "ho229_"+hand+"_"+(kind==="gun"?"cannon":"engine") :
        hand+"_"+(kind==="gun"?"wing_segment":"engine");
      const card = world.legalUpgradeOptions.find(u=>u.id===id);
      expect(card).toBeDefined();
      world.installUpgrade(card!);
    }
    const model = new ProceduralAircraft(world.player);
    try {
      expect(model.contentError).toBeUndefined();
      expect(model.group.getObjectByName("wing-fitting")).toBeUndefined();
      model.group.updateMatrixWorld(true);
      const bays = world.player.parts.filter(p=>p.centerline?.segmentRole==="insert");
      expect(bays).toHaveLength(11);
      expect(bays.every(b=>b.side===sign)).toBe(true);
      const engines = world.player.parts.filter(p=>p.role==="engine" && bays.some(b=>b.id===p.parentId));
      expect(new Set(engines.map(e=>e.parentId)).size).toBe(6);
      for (const engine of engines) expect(engine.x).toBeCloseTo(bays.find(b=>b.id===engine.parentId)!.x,4);
      const weapons = world.player.weapons.filter(w => bays.some(b=>b.id===w.partId ||
        world.player.parts.find(p=>p.id===w.partId)?.parentId===b.id));
      expect(new Set(weapons.map(w=>w.partId)).size).toBe(5);
      const groups = bays.map(bay => {
        const vertices: Vector3[] = [];
        for (const {partId,mesh} of model.effectSites.surfaces) {
          if (partId !== bay.id) continue;
          const pos = mesh.geometry.getAttribute("position");
          for (let i=0;i<pos.count;i++) vertices.push(mesh.localToWorld(new Vector3().fromBufferAttribute(pos,i)));
        }
        expect(vertices.length).toBeGreaterThan(0);
        const xs=vertices.map(v=>v.x*sign);
        const min=Math.min(...xs), max=Math.max(...xs);
        const hit=bay.silhouette!.flat().map(p=>p.x*sign);
        expect(min).toBeCloseTo(Math.min(...hit),4);
        expect(max).toBeCloseTo(Math.max(...hit),4);
        const edge = (x: number) => vertices.filter(v=>Math.abs(v.x*sign-x)<.0001);
        return {min,max,inner:edge(min),outer:edge(max),insertion:bay.centerline!.insertion};
      }).sort((a,b)=>a.min-b.min);
      const profile = wingRefitProfile(frame.id);
      if (profile) {
        const body = hand + "_wing";
        const vertices: Vector3[] = [];
        for (const {partId,mesh} of model.effectSites.surfaces) {
          if (partId !== body) continue;
          const positions = mesh.geometry.getAttribute("position");
          for (let i=0;i<positions.count;i++) vertices.push(mesh.localToWorld(new Vector3().fromBufferAttribute(positions,i)));
        }
        // Both ends must join the original aircraft as well as adjacent inserts.
        for (const seam of [groups[0].inner,groups.at(-1)!.outer]) {
          for (const vertex of seam) expect(vertices.some(v=>v.distanceTo(vertex)<.0002)).toBe(true);
        }
        const total = bays.reduce((sum,b)=>sum+b.centerline!.segmentLength!,0);
        const tipX = profile.ribs.at(-1)![0]+total;
        expect(vertices.some(v=>Math.abs(sign*v.x-tipX)<.0002)).toBe(true);
      }
      for(let i=1;i<groups.length;i++) {
        const a=groups[i-1], b=groups[i];
        if (a.insertion!==b.insertion) continue; // Ho 229 main panel lies between its two chains.
        expect(a.max).toBeCloseTo(b.min,4);
        for(const v of a.outer) expect(b.inner.some(w=>v.distanceTo(w)<.0002)).toBe(true);
      }
      if (frame.geometryProfile==="fokkerDr1") {
        const vertices = groups.flatMap(g=>g.outer);
        expect(Math.max(...vertices.map(v=>v.z))-Math.min(...vertices.map(v=>v.z))).toBeGreaterThan(0);
        for(const engine of engines.slice(1)) {
          expect(engine.z).toBeCloseTo(engines[0].z,5);
          expect(engine.y).toBeCloseTo(engines[0].y!,5);
        }
      }
    } finally {model.dispose();world.dispose();}
  }
});

it.each(AIRFRAMES)("allocates ten distinct engine stations on $name", frame => {
  const world = new World(frame,7,{showroom:true});
  try {
    const id = frame.geometryProfile === "ho229V2" ? "ho229_right_engine" : "right_engine";
    for (let i=0;i<10;i++) world.installUpgrade(world.legalUpgradeOptions.find(u=>u.id===id)!);
    const bays = world.player.parts.filter(p=>p.side===1 && p.centerline?.segmentRole==="insert");
    expect(bays).toHaveLength(10);
    for (const bay of bays) {
      const engines = world.player.parts.filter(p=>p.role==="engine" && p.parentId===bay.id);
      expect(engines).toHaveLength(1);
      expect(engines[0].x).toBeCloseTo(bay.x,5);
    }
  } finally {world.dispose();}
});
