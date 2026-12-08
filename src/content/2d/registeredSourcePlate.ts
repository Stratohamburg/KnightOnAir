import type { AircraftReference, AircraftResearchProfile, AircraftReviewedPanel } from "../../data/aircraft-references/types";

const viewNames = { front: "正视", side: "侧视", plan: "俯视" };

function renderSection(section: AircraftResearchProfile["sections"][number], drawing: AircraftResearchProfile["supplementaryDrawing"]) {
  const xs = section.points.map(([x]) => x);
  const ys = section.points.map(([, y]) => y);
  const left = Math.min(...xs) - 3;
  const top = Math.min(...ys) - 3;
  const bounds = [left, top, Math.max(...xs) - left + 3, Math.max(...ys) - top + 3];
  const original = drawing && drawing.source === section.source ? drawing.image : undefined;
  const outline = section.open ? "polyline" : "polygon";
  return `<figure><figcaption>${section.station}</figcaption>
    <svg viewBox="${bounds.join(" ")}" aria-label="${section.station}机身截面">
      ${original ? `<image class="trace-original" href="${original}" />` : ""}
      <${outline} points="${section.points.map(point => point.join(",")).join(" ")}" fill="${original || section.open ? "none" : "#d6e7e8"}" stroke="#126d8e" vector-effect="non-scaling-stroke"/>
    </svg></figure>`;
}

export function isResearchProfile(reference: AircraftReference): reference is AircraftResearchProfile {
  return "stageLedger" in reference && "pose" in reference && "sourcePanels" in reference;
}

function renderPanel(profile: AircraftResearchProfile, panel: AircraftReviewedPanel, showDraft: boolean) {
  const { view, dimensions, crop, origin } = panel;
  const contours = showDraft ? profile.correctedContours.filter(contour => contour.view === view && contour.corrected) : [];
  const paths = showDraft ? [...profile.rawContours, ...contours].filter(contour => contour.view === view).map(contour =>
    `<path data-part="${contour.partId}" data-role="${contour.role ?? "raw"}" d="${contour.source}" fill="none" stroke="#126d8e" stroke-width="1.5" vector-effect="non-scaling-stroke">
      <title>${contour.partId} · ${contour.evidence}</title></path>`).join("") : "";
  const maskId = `source-${profile.id}-${view}`;
  const abstracts = contours.map(contour => {
    const runs = contour.corrected.match(/M[^M]*/gi) ?? [];
    return `<g data-part="${contour.partId}" data-role="${contour.role ?? "fixed"}"><title>${contour.evidence}</title>${runs.map(run =>
      `<path d="${run.trim()}" fill="${contour.role !== "rigging" && /z\s*$/i.test(run) ? "var(--plate-surface)" : "none"}" vector-effect="non-scaling-stroke"/>`).join("")}</g>`;
  }).join("");
  const frame = panel.displayFrame;
  const radius = (frame?.size[0] ?? crop[2]) / 120;
  const marks = panel.landmarks.map(({ point: [x, y], label }, i) => {
    const [a, b, c, d, tx, ty] = frame?.matrix ?? [1, 0, 0, 1, 0, 0];
    const px = a * x + c * y + tx;
    const py = b * x + d * y + ty;
    const dy = py < (frame ? 0 : crop[1]) + radius * 4 ? radius * 3 : -radius * 1.6;
    return `<g data-locator="${i}" transform="translate(${px} ${py})"><title>${i + 1} · ${label} (${x}, ${y}) px</title>
      <circle r="${radius}" fill="none" stroke="#16495b" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
      <text text-anchor="middle" y="${dy}" font-size="${radius * 3.5}" fill="#16495b" stroke="white" stroke-width="${radius / 2}" paint-order="stroke">${i + 1}</text></g>`;
  }).join("");
  const layers = `
      ${panel.mask ? `<defs><clipPath id="${maskId}"><polygon points="${panel.mask.map(point => point.join(",")).join(" ")}"/></clipPath></defs>` : ""}
      <image class="trace-original" href="${panel.asset}" width="${dimensions[0]}" height="${dimensions[1]}" ${panel.mask ? `clip-path="url(#${maskId})"` : ""}/>
      ${abstracts ? `<g class="reference-abstract-contours">${abstracts}</g>` : ""}
      ${paths ? `<g class="reference-raw-traces">${paths}</g>` : ""}`;
  return `<figure data-projection="${view}"><figcaption>${viewNames[view]} · ${frame && view === "plan" ? "机头朝上" : panel.orientation}</figcaption>
    <svg viewBox="${frame ? [0, 0, ...frame.size].join(" ") : crop.join(" ")}" role="img" aria-label="${profile.prototype} ${viewNames[view]}">
      ${frame ? `<g transform="matrix(${frame.matrix.join(" ")})"><svg x="${crop[0]}" y="${crop[1]}" width="${crop[2]}" height="${crop[3]}" viewBox="${crop.join(" ")}">${layers}</svg></g>` : layers}
      <g class="reference-source-marks">${marks}</g>
    </svg><label class="reference-locator-select">${viewNames[view]}定位 <select>
      <option value="">选择结构细节</option>${panel.landmarks.map((mark, i) => `<option value="${i}">${i + 1} · ${mark.label}</option>`).join("")}
    </select></label><ol class="reference-source-key">${panel.landmarks.map(mark => `<li>${mark.label}</li>`).join("")}</ol>
    <p>${frame ? "登记原图中，" : ""}${panel.reading}</p><small>${panel.datum} (${origin.join(", ")})</small></figure>`;
}

export function registeredSourcePlate(profile: AircraftResearchProfile) {
  const hasTraces = profile.stageLedger.stage2.status === "passed" &&
    ["in-progress", "ready-for-review", "passed"].includes(profile.stageLedger.stage3.status) && profile.rawContours.length > 0;
  const hasAbstract = hasTraces && Object.values(profile.sourcePanels).every(panel =>
    profile.correctedContours.some(contour => contour.view === panel.view && contour.corrected));
  const initialSource = hasAbstract ? "" : " checked";
  const namedParts = new Map(profile.correctedContours.filter(contour => contour.partLabel)
    .map(contour => [contour.partId, contour.partLabel]));
  const current = Object.values(profile.stageLedger).find(stage => stage.status !== "passed");
  const detail = profile.supplementaryDrawing;
  return `<section class="reference-feature-plate aircraft-trace-plate" data-part-view="assembly">
    <div class="reference-section-head"><h2>${hasAbstract ? "整机三视图" : hasTraces ? "三视图描线" : "三视图资料核对"}${hasTraces ? " · " + profile.h5Revision.id : ""}</h2>
      ${hasAbstract ? '<label><input type="checkbox" class="abstract-toggle" checked> 抽象轮廓</label>' : ""}
      ${hasTraces ? `<label><input type="checkbox" class="source-toggle"${initialSource}> 原图</label><label><input type="checkbox" class="raw-toggle"${initialSource}> 原始描线</label>` : ""}
      <label><input type="checkbox" class="source-marks-toggle"${initialSource}> 结构编号</label>
    </div>
    ${hasAbstract && namedParts.size ? `<label>查看部件 <select class="reference-part-select">
      <option value="assembly">整机（隐藏张线）</option><option value="all">整机含张线</option>
      <option value="control">仅舵面</option><option value="rigging">仅张线</option>
      <optgroup label="单个部件">${Array.from(namedParts, ([id, label]) => `<option value="part/${id}">${label}</option>`).join("")}</optgroup>
    </select></label><details><summary>本机部件核对记录</summary><p>${profile.stageLedger.stage3.decision}</p></details>` : ""}
    <p>${profile.pose}</p>
    <div class="trace-panels">${Object.values(profile.sourcePanels).map(panel => renderPanel(profile, panel, hasTraces)).join("")}</div>
    <p>${profile.stage2.sourceQualification}</p>
    ${hasTraces && profile.symmetry.length ? `<details><summary>左右对应站读数</summary><ul>${profile.symmetry.map(row =>
      `<li>${row.partId} · 左 ${row.left} px，右 ${row.right} px，容差 ${row.tolerance} px。 ${row.decision}</li>`).join("")}</ul></details>` : ""}
    ${hasTraces && profile.sections.length ? `<details><summary>机身截面</summary><div class="trace-panels">${profile.sections.map(section => renderSection(section, section.source === profile.sectionDrawing?.source ? profile.sectionDrawing : detail)).join("")}</div>
      ${profile.sectionDrawing ? `<p>${profile.sectionDrawing.note} <a href="${profile.sectionDrawing.image}" target="_blank" rel="noreferrer">查看截面原图</a>
        ${profile.sectionDrawing.stationImage ? ` · <a href="${profile.sectionDrawing.stationImage}" target="_blank" rel="noreferrer">查看切站位置图</a>` : ""}
        · <a href="${profile.sectionDrawing.source}" target="_blank" rel="noreferrer">图纸来源</a></p>` : ""}</details>` : ""}
    ${detail ? `<details><summary>补充图纸</summary><img src="${detail.image}" style="max-width:100%" loading="lazy" alt="${profile.prototype} 补充图纸"><p>${detail.note} <a href="${detail.source}" target="_blank" rel="noreferrer">原图来源 ↗</a></p></details>` : ""}
    ${current?.unresolved.length ? `<p class="reference-feature-blocked-note">${current.unresolved.join(" ")}</p>` : ""}
  </section>`;
}
