import { describe, expect, it } from "vitest";
import { AIRCRAFT_REFERENCES } from "../src/data/aircraftReferences";
import { ww1ReferenceDossiers } from "../src/data/aircraft-references/ww1-dossiers";
import { aircraftReferencePreview, aircraftReviewPlate } from "../src/content/3d/aircraftModels";
import { registeredSourcePlate } from "../src/content/2d/registeredSourcePlate";

describe("WWI reference rebuild", () => {
  it("indexes the twelve independent records alongside Dr.I", () => {
    const group = AIRCRAFT_REFERENCES.filter(profile => profile.era === "ww1");
    expect(group).toHaveLength(13);
    expect(new Set(group.map(profile => profile.id)).size).toBe(13);
    expect(ww1ReferenceDossiers).toHaveLength(12);
    for (const profile of ww1ReferenceDossiers) expect(group).toContain(profile);
  });

  it.each(ww1ReferenceDossiers.map(profile => [profile.id, profile] as const))(
    "%s shows its own registered sources and respects the generation gate", (id, profile) => {
      const plate = aircraftReviewPlate(id)?.() ?? registeredSourcePlate(profile);
      for (const view of ["front", "side", "plan"] as const) {
        const panel = profile.sourcePanels[view]!;
        const [x, y, width, height] = panel.crop;
        expect(panel.view).toBe(view);
        expect(x + width).toBeLessThanOrEqual(panel.dimensions[0]);
        expect(y + height).toBeLessThanOrEqual(panel.dimensions[1]);
        expect(plate).toContain(`viewBox="${panel.crop.join(" ")}"`);
        expect(plate).toContain(`href="${panel.asset}"`);
        const registeredAsset = view === "side" && id === "fokker-dvii" ? "fokker-built-mercedes.jpg"
          : view === "side" && id === "felixstowe-f2a" ? "f2a-fig1.jpg" : undefined;
        if (registeredAsset) expect(panel.asset).toContain(registeredAsset);
        else expect(panel.asset).toBe(profile.threeView?.src);
        expect(panel.landmarks.length).toBeGreaterThan(0);
        const contours = profile.correctedContours.filter(contour => contour.view === view);
        const parts = new Set(contours.map(contour => contour.partId));
        expect([...parts].some(part => ["fuselage", "hull", "crew-nacelle"].includes(part))).toBe(true);
        expect([...parts].some(part => ["main-wing", "upper-wing"].includes(part))).toBe(true);
        if (view === "plan") expect(contours.some(c => c.partId.startsWith("elevator") && c.role === "control")).toBe(true);
        if (view === "side") expect(contours.some(c => c.partId.startsWith("rudder") && c.role === "control")).toBe(true);
        if (view === "front") expect(parts.has("gear") || parts.has("float-left")).toBe(true);
        for (const contour of contours) {
          expect(contour.corrected).toMatch(/^M/);
          expect(plate).toContain(`data-part="${contour.partId}"`);
        }
        for (const { point: [px, py], label } of panel.landmarks) {
          expect(px).toBeGreaterThanOrEqual(x);
          expect(py).toBeGreaterThanOrEqual(y);
          expect(px).toBeLessThan(x + width);
          expect(py).toBeLessThan(y + height);
          expect(plate).toContain(label);
        }
      }
      if (profile.h5Revision.status === "h5-draft") {
        expect(plate).toContain('class="abstract-toggle" checked');
        expect(plate).not.toContain('class="source-toggle" checked');
        expect(aircraftReviewPlate(id)).toBeDefined();
        for (const section of profile.sections) {
          expect(plate).toContain(section.station);
          expect(section.points.length).toBeGreaterThanOrEqual(3);
          if (section.source === profile.supplementaryDrawing?.source) {
            expect(plate).toContain(`class="trace-original" href="${profile.supplementaryDrawing.image}"`);
          }
        }
        for (const view of ["front", "plan"] as const) {
          const traces = profile.rawContours.filter(contour => contour.view === view);
          expect(traces.some(contour => contour.side === "left")).toBe(true);
          expect(traces.some(contour => contour.side === "right")).toBe(true);
        }
        for (const contour of profile.rawContours) {
          const panel = profile.sourcePanels[contour.view]!;
          const [x, y, width, height] = panel.crop;
          const samples = [...contour.source.matchAll(/[ML]\s*(-?\d+)\s+(-?\d+)/g)];
          expect(samples.length).toBeGreaterThanOrEqual(2);
          for (const [, px, py] of samples) {
            expect(Number(px)).toBeGreaterThanOrEqual(x);
            expect(Number(px)).toBeLessThan(x + width);
            expect(Number(py)).toBeGreaterThanOrEqual(y);
            expect(Number(py)).toBeLessThan(y + height);
          }
          expect(plate).toContain(`d="${contour.source}"`);
        }
      }
      if (profile.stageLedger.stage3.status !== "passed") {
        expect(profile.generationGate).toEqual({ preview: "closed", production: "closed" });
        expect(aircraftReferencePreview(id)).toBeUndefined();
      }
    },
  );

  it.each(ww1ReferenceDossiers)("keeps wires, controls and fixed parts independently inspectable on $id", profile => {
    const plate = registeredSourcePlate(profile);
    const parts = profile.correctedContours;
    expect(plate).toContain('data-part-view="assembly"');
    expect(parts.some(c => c.role === "rigging")).toBe(true);
    for (const c of parts) {
      expect(c.partLabel).toBeTruthy();
      expect(plate).toContain(`value="part/${c.partId}"`);
      if (c.role === "rigging") expect(c.corrected).not.toMatch(/z/i);
      expect(new Set(parts.filter(p => p.partId === c.partId).map(p => p.role)).size).toBe(1);
    }
    const plan = parts.filter(c => c.view === "plan");
    for (const side of ["left", "right"]) {
      const aileron = plan.find(c => c.partId === `aileron-${side}`);
      if (profile.id === "fokker-eiii") expect(aileron).toBeUndefined();
      else {
        expect(aileron?.role).toBe("control");
        expect(aileron?.corrected).toMatch(/Z$/);
      }
    }
  });

  it("retains the O/400 wires on both sides of the nacelles and over both wing panels", () => {
    const profile = ww1ReferenceDossiers.find(record => record.id === "handley-page-o400")!;
    for (const side of ["left", "right"]) {
      for (const [view, part] of [["front", "center-bay-wire"], ["front", "inner-bay-wire"], ["plan", "overwing-wire"]]) {
        const wire = profile.correctedContours.find(c => c.view === view && c.partId === part + "-" + side);
        expect(wire?.role).toBe("rigging");
        expect(wire?.side).toBe(side);
        expect(wire?.source).toContain("L");
        expect(wire?.corrected.match(/M/g)?.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("keeps the open M-9 mid-hull detail open over its own section sheet", () => {
    const profile = ww1ReferenceDossiers.find(record => record.id === "grigorovich-m9")!;
    const plate = registeredSourcePlate(profile);
    const section = profile.sections.find(record => record.station.startsWith("Б–Б"))!;
    expect(section.source).toBe(profile.sectionDrawing?.source);
    expect(plate).toContain(`class="trace-original" href="${profile.sectionDrawing!.image}"`);
    expect(plate).toContain(`<polyline points="${section.points.map(point => point.join(",")).join(" ")}"`);
  });

  it("shows the Camel half-frames over the section plate and links to the separate station key", () => {
    const profile = ww1ReferenceDossiers.find(record => record.id === "sopwith-camel-f1")!;
    const plate = registeredSourcePlate(profile);
    const drawing = profile.sectionDrawing!;
    expect(drawing.stationImage).toBeTruthy();
    expect(drawing.stationImage).not.toBe(drawing.image);
    expect(plate).toContain(`href="${drawing.stationImage}"`);
    expect(profile.sections.map(section => section.station.split("–")[0])).toEqual(
      ["A", "B", "C", "D", "E", "F", "G", "H", "I", "K"],
    );
    for (const section of profile.sections) {
      expect(section.source).toBe(drawing.source);
      expect(plate).toContain(`<polyline points="${section.points.map(point => point.join(",")).join(" ")}"`);
    }
  });

  it("keeps a rejected draft out of the plate even if stale contour data is supplied", () => {
    const profile = ww1ReferenceDossiers[0];
    const plate = registeredSourcePlate({
      ...profile,
      stageLedger: { ...profile.stageLedger, stage3: { ...profile.stageLedger.stage3, status: "rejected" } },
      rawContours: [{
        view: "front", partId: "stale", side: "left", source: "M6 6 L90 10",
        corrected: "", tolerance: "", evidence: "", disposition: "raw",
      }],
    });
    expect(plate).not.toContain("M6 6 L90 10");
    expect(plate).not.toContain("左右对应站读数");
    expect(plate).not.toContain('class="reference-abstract-contours"');
    expect(plate).toContain("结构编号");
  });
});
