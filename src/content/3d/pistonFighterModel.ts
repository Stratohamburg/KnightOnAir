import { installedWingBays, placedWing, wingRefitProfile } from "../../simulation/WingRefit";
import * as THREE from "three";
import { fighterSpan, fighterStationZ, fighterUnit, type BodyRing, type FighterSheet, type SurfaceRib, ribAt, wingRibs } from "../../data/aircraft-references/shared/fighterSheet";
import { partFromRecipe } from "../../simulation/parts";
import type { AircraftModelContext, AircraftVisualFrame } from "./aircraftModels";
import type { ReferenceAircraft } from "./AircraftFactory";
import { partAnchor } from "./anchors";
import { loft, type Vertex } from "./sectionLoft";

export { fighterUnit } from "../../data/aircraft-references/shared/fighterSheet";
const segments = 24;
const mix = THREE.MathUtils.lerp;

export function fighterFrame(sheet: FighterSheet): AircraftVisualFrame {
  const a = sheet.assembly;
  return { id: a.frameId, liveryId: a.model.liveryId, geometryProfile: a.profile as AircraftVisualFrame["geometryProfile"], era: "ww2", shape: "plane",
    name: sheet.title, role: "单发螺旋桨战斗机", color: a.color, accent: a.trim,
    wingspan: fighterSpan, length: a.length * fighterUnit, liftCenterY: .1, liftCenterZ: .45 };
}

const chordSamples = [0,.025,.08,.16,.30,.48,.68,.84,.95,1];
function skinFraction(chord: number, upper: boolean) {
  // A rounded leading edge, maximum thickness near 30% and a sharp trailing
  // edge. The registered front silhouette supplies the actual rib thickness.
  const thickness = 5 * (.2969*Math.sqrt(chord)-.126*chord-.3516*chord**2+.2843*chord**3-.1036*chord**4);
  const camber = chord <= .2 ? (2*.2*chord-chord**2)/.04 : ((1-.4)+.4*chord-chord**2)/.64;
  return .40 + .10 * camber + (upper ? 1 : -1) * thickness;
}
const peak = skinFraction(.30,true), trough = Math.min(...chordSamples.map(c => skinFraction(c,false)));
const ribY = (r: SurfaceRib, c: number, upper: boolean) =>
  mix(r[4],r[3],(skinFraction(c,upper)-trough)/(peak-trough));

export function createFighterPreview(sheet: FighterSheet): ReferenceAircraft {
  const frame = fighterFrame(sheet);
  const z = (station: number) => fighterStationZ(sheet, station);
  const firstRib = wingRibs(sheet)[1];
  const wing = (side: -1 | 1) => partFromRecipe(side < 0 ? "left_wing" : "right_wing", {
    role: "wing", side, slot: side < 0 ? "leftWing" : "rightWing", parentId: "center_body",
    x: side*firstRib[0]*fighterUnit, y: (95-firstRib[3])*fighterUnit, z: z(firstRib[1]-14),
  });
  return { frame, parts: [
    partFromRecipe("center_body", { role: "body" }), wing(-1), wing(1),
    partFromRecipe("engine_0",{ role: "engine", slot: "nose", parentId: "center_body", y: 0, z: z(sheet.assembly.propStation) }),
    partFromRecipe("tail",{ role: "tail", slot: "tail", parentId: "center_body", y: 0, z: z(sheet.assembly.fin[0][0]) }),
  ], weapons: [], x:0,z:0,prevX:0,prevZ:0,vx:0,vz:0,heading:0,bank:0,speed:0,energy:0,
  stats: { wingspan:frame.wingspan,length:frame.length,maxSpeed:1 } };
}

export function buildPistonFighter(ctx: AircraftModelContext, sheet: FighterSheet) {
  const a = sheet.assembly;
  const spec = a.model;
  // Author in registered plate coordinates. Positive lateral distance is port
  // in the nose-on camera. The model roots own anchors in game units.
  const point = (x: number, ordinate: number, station: number): Vertex =>
    [x*fighterUnit,(95-ordinate)*fighterUnit,fighterStationZ(sheet, station)];
  const part = (id: string) => {
    const owner = ctx.actor.parts.find(p => p.id === id)!;
    const {root,material} = ctx.partRoot(owner);
    const anchor = partAnchor(owner);
    root.position.set(anchor.x,anchor.y,anchor.z);
    const datum = new THREE.Group();
    datum.position.copy(root.position).negate();
    root.add(datum);
    return {owner,datum,material};
  };
  const center = part("center_body"), tail = part("tail"), engine = part("engine_0");
  const eligible = new Set(["engine-cowling","fuselage","fin-rudder","tailplane-elevator","main-wing","outer-wing","folding-tip","cooler-oil","cooler-radiator"]);
  const metal = ctx.paint(a.trim), dark = ctx.paint("#293235"), glass = ctx.paint("#547684");
  let wingCacheKey = "";
  const add = (parent: THREE.Object3D, name: string, make: () => THREE.BufferGeometry, material: THREE.Material) => {
    const node = ctx.mesh(ctx.geometry(a.profile+":"+name+wingCacheKey, make),material,parent);
    node.name = name;
    if (eligible.has(name)) {
      let host = parent;
      while (host.parent && !ctx.actor.parts.some(p => p.id === host.name)) host = host.parent;
      ctx.effectSites.surfaces.push({partId: host.name, mesh: node});
    }
    return node;
  };
  const shell = (rows: BodyRing[], dome = false) => loft(rows.map(([s,w,h,l]) =>
    Array.from({length:dome ? 13 : segments}, (_,i) => {
      const angle = i*Math.PI/12;
      return point(w*Math.cos(angle),dome ? l-(l-h)*Math.sin(angle) : (l+h)/2-(l-h)*Math.sin(angle)/2,s);
    })));
  const bodyRows: BodyRing[] = [...a.body, ...sheet.aftSections.map(r =>
    [r.station,(r.right-r.left)/2,r.deck,r.belly] as BodyRing)].sort((a,b)=>a[0]-b[0]);
  const spinnerEnd = spec.cowlingUsesEngineMaterial ? 26 : 16;
  const cowlEnd = spec.cowlingUsesEngineMaterial ? 108 : 56;
  add(engine.datum,"spinner",()=>shell(bodyRows.filter(r=>r[0]<=spinnerEnd)),metal);
  add(engine.datum,"engine-cowling",()=>shell(bodyRows.filter(r=>r[0]>=spinnerEnd && r[0]<=cowlEnd)),spec.cowlingUsesEngineMaterial ? engine.material : dark);
  add(center.datum,"fuselage",()=>shell(bodyRows.filter(r=>r[0]>=cowlEnd)),center.material);
  add(center.datum,"canopy",()=>shell(a.canopy,true),glass);
  for (const i of spec.canopyFrameIndices) {
    const [s,w,h,l] = a.canopy[i];
    add(center.datum,"canopy-frame-"+i,()=>shell([[s-.6,w+.35,h-.35,l],[s+.6,w+.35,h-.35,l]],true),center.material);
  }
  add(tail.datum,"fin-rudder",()=>shell(a.fin),tail.material);

  const rod = (parent: THREE.Object3D,name: string,from: Vertex,to: Vertex,r: number,mat: THREE.Material,rEnd=r) => {
    const start = new THREE.Vector3(...from), end = new THREE.Vector3(...to);
    const direction = end.clone().sub(start);
    const node = add(parent,name,()=>new THREE.CylinderGeometry(rEnd*fighterUnit,r*fighterUnit,direction.length(),8),mat);
    node.position.copy(start).lerp(end,.5);
    node.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),direction.normalize());
    if (name.startsWith("exhaust-"))
      ctx.effectSites.add(engine.owner.id, name, "exhaust", parent, to, { direction: direction.toArray(), radius: rEnd*fighterUnit });
    if (name === "antenna-mast" || name === "arrestor-hook" || name === "pitot")
      ctx.effectSites.add(name === "pitot" ? "right_wing" : name === "arrestor-hook" ? "tail" : "center_body",
        name, "protrusion", parent, to);
    return node;
  };
  const hub = add(engine.datum,"propeller-hub",()=>new THREE.CylinderGeometry(4*fighterUnit,4*fighterUnit,4*fighterUnit,12).rotateX(Math.PI/2),dark);
  hub.position.set(...point(0,95,a.propStation));
  for (let i=0;i<3;i++) {
    const blade = add(hub,"propeller-blade",()=> {
      const stations = [[3,1.4,0],[12,2,0],[26,3.4,1],[40,3.9,1.8],[a.propRadius-3,2,2],[a.propRadius,.5,1.5]];
      return loft(stations.map(([radius,width,sweep]) => Array.from({length:8},(_,j): Vertex => {
        const angle = j*Math.PI/4;
        return [(sweep+width*Math.cos(angle))*fighterUnit,radius*fighterUnit,(.85*Math.sin(angle)+.16*width*Math.cos(angle))*fighterUnit];
      })));
    },dark);
    blade.rotation.z = Math.PI + i*Math.PI*2/3;
  }
  ctx.registerPropeller(hub,engine.owner);
  const ribs = wingRibs(sheet);
  const skin = (rows: SurfaceRib[]) => loft(rows.map(r => {
    const v = (c: number,upper: boolean) => point(r[0],ribY(r,c,upper),mix(r[1],r[2],c)-14);
    return [...chordSamples.map(c=>v(c,true)),...chordSamples.slice(1,-1).reverse().map(c=>v(c,false))];
  }));
  for (const port of [true,false]) {
    const bays = installedWingBays(ctx.actor.parts, port ? 1 : -1);
    const layout = bays.length ? placedWing(wingRefitProfile(ctx.frame.id)!, bays) : undefined;
    wingCacheKey = layout ? ":" + bays.map(p=>p.centerline!.segmentLength).join(",") : "";
    const wingPoint = (x: number, y: number, z: number): Vertex => {
      const p = point(x,y,z);
      if (layout) {
        const dx = layout.displacement(p[0]);
        p[0] += dx; p[1] += dx*layout.rise; p[2] += dx*layout.sweep;
      }
      return p;
    };
    const wing = part(port ? "right_wing" : "left_wing");
    const wingSpace = new THREE.Group();
    wing.datum.add(wingSpace);
    wingSpace.scale.x = port ? 1 : -1;
    const tailSkin = add(tail.datum,"tailplane-elevator",()=>skin(a.tailplane),tail.material);
    tailSkin.scale.x = wingSpace.scale.x;
    const tipPoint = (r: SurfaceRib, chord: number, onWing = true): Vertex => (onWing ? wingPoint : point)(r[0],ribY(r,chord,true),mix(r[1],r[2],chord)-14);
    const wingEnd = ribs[ribs.length-1], tailEnd = a.tailplane[a.tailplane.length-1];
    ctx.effectSites.add(wing.owner.id, "tip", "wingTip", wingSpace, tipPoint(wingEnd, .9));
    ctx.effectSites.add("tail", port ? "port-tip" : "starboard-tip", "tailTip", tailSkin, tipPoint(tailEnd, .9,false));
    const midRib = (fraction: number) => ribAt(ribs,ribs[0][0] + fraction*(wingEnd[0]-ribs[0][0]));
    const inner = new THREE.Vector3(...tipPoint(midRib(.18),1));
    const outer = new THREE.Vector3(...tipPoint(midRib(.82),1));
    const halfSpan = outer.clone().sub(inner).multiplyScalar(.5);
    ctx.effectSites.add(wing.owner.id, "surface", "wingFlow", wingSpace, tipPoint(midRib(.5),0),
      {end:inner.lerp(outer,.5).toArray(), halfSpan:halfSpan.toArray()});
    if (layout) {
      const fromMetres = ([x,f,b,h,l]: SurfaceRib): SurfaceRib => [x/fighterUnit,
        a.length/2-f/fighterUnit+14,a.length/2-b/fighterUnit+14,95-h/fighterUnit,95-l/fighterUnit];
      add(wingSpace,"main-wing",()=>skin(layout.inboard.map(fromMetres)),wing.material);
      add(wingSpace,spec.wingTerminalPart,()=>skin(layout.outboard.map(fromMetres)),wing.material);
      for (const [index,{part: bay,section}] of layout.panels.entries()) {
        const owner = part(bay.id);
        const panel = add(owner.datum,"wing-extension-"+index,()=>skin(section.map(fromMetres)),owner.material);
        panel.scale.x = wingSpace.scale.x;
        ctx.effectSites.surfaces.push({partId:bay.id,mesh:panel});
        ctx.effectSites.addWingFlow(bay.id,"surface",panel);
      }
    }
    if (spec.wingAttachment === "cannon-fairing") {
      if (!layout) add(wingSpace,"main-wing",()=>skin(ribs),wing.material);
    } else {
      const foldSpan = spec.foldSpan!;
      const seam = ribAt(ribs,foldSpan);
      if (!layout) add(wingSpace,"main-wing",()=>skin([...ribs.filter(r=>r[0]<foldSpan),seam]),wing.material);
      if (!layout) add(wingSpace,"folding-tip",()=>skin([seam,...ribs.filter(r=>r[0]>foldSpan)]),wing.material);
    }
    const attachment = spec.wingAttachmentGeometry;
    if (spec.wingAttachment === "cannon-fairing" || ctx.actor.weapons.some(weapon => weapon.partId === wing.owner.id))
      rod(wingSpace,spec.wingAttachment,point(...attachment.from),point(...attachment.to),attachment.radius,dark,attachment.endRadius);
    const skinPoint = (x: number, planY: number): Vertex => {
      const r = ribAt(ribs,x);
      const chord = THREE.MathUtils.clamp((planY-r[1])/(r[2]-r[1] || 1),0,1);
      return wingPoint(x,ribY(r,chord,true)-.2,planY-14);
    };
    const { inner: hingeInner, outer: hingeOuter, fore: hingeFore, tip: hingeTip } = spec.aileron;
    rod(wingSpace,"aileron-hinge",skinPoint(hingeInner,hingeFore),skinPoint(hingeOuter,hingeTip),.42,dark);
    rod(wingSpace,"aileron-inner-edge",skinPoint(hingeInner,hingeFore),skinPoint(hingeInner,ribAt(ribs,hingeInner)[2]),.42,dark);
    if (spec.foldSpan !== undefined) {
      const r = ribAt(ribs,spec.foldSpan);
      for(let i=1;i<chordSamples.length;i++) {
        const prev = mix(r[1],r[2],chordSamples[i-1]), next = mix(r[1],r[2],chordSamples[i]);
        rod(wingSpace,"fold-line-"+i,skinPoint(spec.foldSpan,prev),skinPoint(spec.foldSpan,next),.37,metal);
      }
    }
    for (let i=0;i<spec.exhaust.count;i++) {
      const s = spec.exhaust.firstStation + i * spec.exhaust.stationStep;
      const x = (port ? 1 : -1) * spec.exhaust.xMagnitude;
      rod(engine.datum,"exhaust-"+(port?"port-":"starboard-")+i,point(x,spec.exhaust.yStart,s),
        point(x+(port?2:-2),spec.exhaust.yEnd,s+spec.exhaust.stationEndOffset),spec.exhaust.radius,dark,spec.exhaust.endRadius);
    }
    // Conform the national marking to the upper skin at its actual span and chord.
    const { x: markX, z: markZ } = spec.marking;
    const disc = (radius: number, color: string, layer: number) => {
      const make = () => {
        const v: number[] = [], indices: number[] = [];
        for (let ring=0;ring<=4;ring++) for(let i=0;i<32;i++) {
          const ang = i*Math.PI/16;
          const x = markX + ring/4*radius*Math.cos(ang);
          const s = markZ + ring/4*radius*Math.sin(ang);
          const r = ribAt(ribs,x);
          v.push(...wingPoint(x,ribY(r,(s+14-r[1])/(r[2]-r[1]),true)-.36-layer*.09,s));
          if(ring>0) {
            const k = ring*32+i, next = ring*32+(i+1)%32;
            indices.push(k-32,k,next,next,next-32,k-32);
          }
        }
        const g = new THREE.BufferGeometry();
        g.setAttribute("position",new THREE.Float32BufferAttribute(v,3));g.setIndex(indices);g.computeVertexNormals();
        return g;
      };
      add(wingSpace,"roundel-"+layer,make,ctx.paint(color));
    };
    for (const layer of spec.marking.layers) disc(layer.radius, layer.color, layer.layer);
    if (port) {
      const y = spec.pitot.y || ribY(ribAt(ribs,spec.pitot.x),0,true);
      if (spec.pitot.strut) rod(wingSpace,"pitot-strut",wingPoint(spec.pitot.strut.x,spec.pitot.strut.y,spec.pitot.strut.station),wingPoint(spec.pitot.x,y,spec.pitot.station),.8,dark);
      rod(wingSpace,"pitot",wingPoint(spec.pitot.x,y,spec.pitot.station),wingPoint(spec.pitot.x,y,spec.pitot.endStation),.8,dark,.48);
    }
    for (const cooler of spec.coolers.filter(cooler => (cooler.name === "oil") === port)) {
      const { offset, radius, station: s, endStation: end, height: h, middle: mid } = cooler;
      // Inlet rim and recessed dark core are separate from the outer casing.
      const ring = (s: number, width: number, height: number, mid: number): Vertex[] => {
        const count = cooler.shape === "round" ? 20 : 8;
        return Array.from({length:count},(_,i) => {
          const angle=i*2*Math.PI/count;
          const coord=(n:number)=>cooler.shape === "round" ? n : Math.sign(n)*Math.abs(n)**.24;
          return point(offset+width*coord(Math.cos(angle)),mid-height*coord(Math.sin(angle)),s);
        });
      };
      add(wingSpace,"cooler-"+cooler.name,()=>loft([ring(s,radius,h,mid),ring(s+9,radius,h,mid),ring(end,radius*.85,h*.50,mid-3)],false,true),wing.material);
      add(wingSpace,"cooler-lip-"+port,()=>loft([ring(s,radius*.79,h*.73,mid),ring(s,radius,h,mid)],false,false),metal);
      add(wingSpace,"cooler-inlet-"+port,()=>loft([ring(s+2,radius*.79,h*.73,mid),ring(s,radius*.79,h*.73,mid)],true,false),dark);
    }
  }
  const mast = spec.mast;
  rod(center.datum,"antenna-mast",point(0,mast[1],mast[0]),point(0,mast[3],mast[2]),1.2,metal,.55);
  const wheelStation = spec.wheel.station;
  const wheelY = spec.wheel.y;
  rod(tail.datum,"tailwheel-strut",point(0,wheelY-8,wheelStation-3),point(0,wheelY,wheelStation),1.1,metal);
  const wheel = add(tail.datum,"tailwheel",()=>new THREE.CylinderGeometry(3.2*fighterUnit,3.2*fighterUnit,2.2*fighterUnit,12).rotateZ(Math.PI/2),dark);
  wheel.position.set(...point(0,wheelY,wheelStation));
  if (spec.tailHook) rod(tail.datum,"arrestor-hook",point(...spec.tailHook.from),point(...spec.tailHook.to),1.2,metal);
}
