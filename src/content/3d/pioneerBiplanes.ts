import { pioneerWings } from "../../data/pioneerWingStations";
import { PioneerAssembly, sides, wingId, type Point3, type Rib, linen, iron } from "./pioneerAssembly";

const body = "center_body",
  tail = "tail",
  engine = "engine_0";
type BoomStation = [z: number, halfWidth: number, upper: number, lower: number];
function booms(a: PioneerAssembly, stations: BoomStation[], radius = 0.041) {
  for (const s of sides) {
    let previous: [Point3, Point3] | undefined;
    for (const [z, x, upper, lower] of stations) {
      const top: Point3 = [s * x, upper, z],
        bottom: Point3 = [s * x, lower, z];
      a.rod(tail, top, bottom, radius * 0.7);
      if (previous) {
        a.rod(tail, previous[0], top, radius);
        a.rod(tail, previous[1], bottom, radius);
        a.wire(tail, previous[0], bottom);
        a.wire(tail, previous[1], top);
        a.wire(tail, previous[1], [-bottom[0], bottom[1], bottom[2]]);
      }
      if (s === 1) a.rod(tail, bottom, [-x, lower, z], radius * 0.68);
      previous = [top, bottom];
    }
  }
}
function pusherEngine(a: PioneerAssembly, z: number, y: number, r: number) {
  a.box(engine, [0, y - 0.07, z + 0.37], [0.54, 0.39, 0.62], iron, "crankcase");
  for (const s of sides)
    for (const d of [0.19, 0.36, 0.53, 0.7]) {
      a.rod(engine, [s * 0.17, y + 0.04, z + d], [s * 0.32, y + 0.3, z + d], 0.087, iron, "cylinders");
    }
  a.prop(engine, [0, y, z], r);
}

export function voisin(a: PioneerAssembly) {
  a.hull(
    body,
    [
      [4.13, 0.34, -0.68, -0.06],
      [3.91, 0.46, -0.8, 0.09],
      [3.35, 0.5, -0.88, 0.49],
      [2.88, 0.48, -0.86, 0.14],
      [2.13, 0.47, -0.79, 0.13],
      [1.01, 0.36, -0.67, 0.11],
      [0.53, 0.23, -0.47, -0.1],
    ],
    "#b39a73",
    false,
    [1, 3],
  );
  for (const s of sides) {
    const part = wingId(s);
    a.wing(part, s, pioneerWings.reference_voisin_iii!.upper!);
    a.wing(part, s, pioneerWings.reference_voisin_iii!.ribs);
    a.stays(
      s,
      [
        [0.57, 0.57],
        [1.68, 1.68],
        [3.45, 3.45],
        [5.4, 5.88],
      ],
      -0.35,
      1.11,
      2.12,
      1.12,
      0.05,
    );
    for (const x of [1.68, 3.45]) a.wire(part, [s * 0.72, -1.43, 1.14], [s * x, -0.35, 1.12]);
    a.wing(
      tail,
      s,
      [
        [0, -3.56, -4.68, 0.06],
        [2.75, -3.56, -4.68, 0.06],
        [2.96, -4.57, -4.68, 0.06],
      ],
      "tailplane",
    );
  }
  booms(a, [
    [0.88, 2.84, 1.1, -0.34],
    [-0.34, 2.41, 1.08, -0.32],
    [-1.93, 1.52, 1.06, -0.28],
    [-3.9, 0.65, 1.03, -0.23],
  ]);
  a.fin(tail, 0, [
    [-3.89, 1.66],
    [-4.57, 1.68],
    [-4.72, 1.53],
    [-4.72, -0.62],
    [-4.36, -0.76],
    [-3.91, -0.69],
  ]);
  for (const s of sides) a.rod(tail, [s * 0.65, 1.03, -3.9], [0, 1.03, -3.9]);
  a.gear(body, 0.72, -1.44, 1.19, 0.38, [0.4, -0.44, 2.32], [0.3, -0.52, 0.61]);
  a.gear(body, 0.56, -1.49, 4.48, 0.25, [0.28, -0.37, 3.95], [0.38, -0.67, 2.9]);
  pusherEngine(a, 0.23, 0.28, 1.24);
}

export function farman(a: PioneerAssembly) {
  a.hull(
    body,
    [
      [3.69, 0.15, -0.14, 0.11],
      [3.61, 0.31, -0.19, 0.38],
      [3.32, 0.43, -0.2, 0.6],
      [3.13, 0.47, -0.2, 0.82],
      [2.88, 0.46, -0.19, 0.6],
      [1.51, 0.41, -0.1, 0.56],
      [1.21, 0.28, -0.08, 0.3],
    ],
    "#c29a59",
    false,
    [2, 4],
  );
  for (const s of sides) {
    const part = wingId(s);
    a.wing(part, s, pioneerWings.reference_farman_mf11!.upper!);
    a.wing(part, s, pioneerWings.reference_farman_mf11!.ribs);
    a.stays(
      s,
      [
        [0.5, 0.5],
        [1.71, 1.71],
        [3.32, 3.32],
        [5.39, 5.39],
      ],
      -0.59,
      1.14,
      2.18,
      1.26,
      0.02,
    );
    for (const z of [2.18, 1.26]) a.rod(part, [s * 5.39, -0.59, z], [s * 7.45, 1.14, z + 0.02]);
    a.wing(
      tail,
      s,
      [
        [0, -3.55, -4.6, 0.21],
        [1.59, -3.55, -4.6, 0.21],
        [1.85, -3.59, -4.53, 0.21],
      ],
      "tailplane",
    );
    a.rod(body, [s * 1.31, -1.06, 3.95], [s * 1.31, -1.4, 3.42], 0.053);
    a.rod(body, [s * 1.31, -1.4, 3.42], [s * 1.31, -1.4, 0.6], 0.053);
    a.wheel(body, [s * 1.53, -1.38, 1.97], 0.35);
  }
  booms(a, [
    [1.15, 2.18, 1.1, -0.56],
    [-0.46, 2.01, 0.85, -0.3],
    [-1.98, 1.85, 0.57, -0.08],
    [-3.38, 1.68, 0.39, 0.1],
    [-4.42, 1.6, 0.23, 0.21],
  ]);
  for (const s of sides)
    a.fin(tail, s * 1.6, [
      [-3.97, 0.05],
      [-4.04, 0.87],
      [-4.48, 1.08],
      [-4.67, 1.02],
      [-4.64, 0.21],
      [-4.37, 0.01],
    ]);
  a.gear(body, 1.16, -1.38, 1.97, 0.35, [1.31, -0.56, 2.18], [1.31, -0.56, 1.26]);
  pusherEngine(a, 0.54, 0.36, 1.32);
}

export function caudron(a: PioneerAssembly) {
  a.hull(
    body,
    [
      [2.91, 0.35, -0.09, 0.86],
      [2.78, 0.46, -0.22, 0.88],
      [1.87, 0.5, -0.25, 0.89],
      [1.46, 0.48, -0.23, 0.78],
      [1.09, 0.42, -0.13, 0.54],
      [0.86, 0.37, -0.1, 0.73],
      [0.19, 0.15, 0.08, 0.53],
    ],
    "#a58052",
    true,
    [2, 3],
  );
  for (const s of sides) {
    const part = wingId(s);
    a.wing(part, s, pioneerWings.reference_caudron_g3!.upper!);
    a.wing(part, s, pioneerWings.reference_caudron_g3!.ribs);
    a.stays(
      s,
      [
        [0.5, 0.5],
        [1.61, 1.61],
        [3.66, 3.66],
      ],
      -0.27,
      1.19,
      2.21,
      1.09,
    );
    for (const z of [2.21, 1.09]) a.rod(part, [s * 3.66, -0.27, z], [s * 5.89, 1.19, z]);
    a.wing(
      tail,
      s,
      [
        [0, -2.05, -2.88, 0.06],
        [0.35, -2.05, -2.88, 0.06],
        [0.6, -2.05, -3.17, 0.06],
        [1.96, -2.05, -3.2, 0.06],
        [2.23, -2.05, -3.12, 0.06],
      ],
      "tailplane",
    );
    a.fin(tail, s * 1.59, [
      [-2.17, 0.08],
      [-2.41, 0.58],
      [-2.79, 1.01],
      [-3.17, 1.23],
      [-3.17, 0.15],
      [-2.59, -0.07],
    ]);
    a.rod(tail, [s * 1.59, -1.11, 3.2], [s * 1.59, -1.27, 2.75], 0.048);
    a.rod(tail, [s * 1.59, -1.27, 2.75], [s * 1.59, -1.27, 1.0], 0.048);
    a.wheel(body, [s * 1.92, -1.07, 2.46], 0.34);
  }
  booms(a, [
    [2.43, 1.59, 1.18, -1.26],
    [0.82, 1.59, 0.9, -1.14],
    [-0.95, 1.59, 0.45, -0.97],
    [-2.63, 1.59, 0.08, -0.76],
  ]);
  a.gear(body, 1.54, -1.07, 2.46, 0.34, [1.59, -0.28, 2.24], [1.59, -0.28, 1.15]);
  for (let i = 0; i < 9; i++) {
    const angle = (2 * Math.PI * i) / 9;
    a.rod(
      engine,
      [0, 0.45, 3.02],
      [0.385 * Math.cos(angle), 0.45 + 0.385 * Math.sin(angle), 3.02],
      0.083,
      iron,
      "radial-cylinders",
    );
  }
  a.prop(engine, [0, 0.45, 3.21], 1.08);
}

export function boxKite(a: PioneerAssembly) {
  // November 1906: three open Hargrave cells on either side of the basket.
  for (const s of sides) {
    const part = wingId(s);
    const ribs: Rib[] = pioneerWings.reference_santos_14bis!.ribs;
    for (const dy of [-0.57, 0.99])
      a.wing(
        part,
        s,
        ribs.map(([x, f, b, h]) => [x, f, b, h + dy]),
        "cell-horizontal-skins",
        0.017,
        0.025,
        0.013,
      );
    for (const [x, f, b, h] of ribs) {
      a.fin(
        part,
        s * x,
        [
          [f, h - 0.57],
          [f, h + 0.99],
          [b, h + 0.94],
          [b, h - 0.62],
        ],
        "cell-vertical-skins",
        0.028,
      );
    }
    for (let i = 1; i < ribs.length; i++) {
      const [x, f, b, h] = ribs[i],
        [px, pf, pb, ph] = ribs[i - 1];
      a.wire(part, [s * x, h - 0.59, f], [s * px, ph + 0.98, pf]);
      a.wire(part, [s * x, h + 0.98, b], [s * px, ph - 0.59, pb]);
    }
    a.wing(
      part,
      s,
      [
        [3.99, -2.98, -3.55, 1.52],
        [4.85, -2.54, -3.56, 1.65],
        [5.61, -2.87, -3.22, 1.74],
      ],
      "outer-cell-aileron",
      0.015,
      0.12,
    );
    a.rod(part, [s * 3.97, 0.32, -3.4], [s * 3.97, -0.63, -3.4]);
    for (const [x, z] of [
      [2.21, -2.6],
      [5.73, -2.32],
      [5.73, -4.18],
    ])
      a.wire(part, [s * 3.97, -0.63, -3.4], [s * x, ribs[x === 2.21 ? 1 : 3][3] - 0.56, z]);
    for (const y of [-0.53, 0.68])
      a.wing(
        "nose",
        s,
        [
          [0, 4.8, 2.9, y],
          [0.99, 4.8, 2.9, y],
        ],
        "box-canard",
        0.015,
        0.015,
        0.013,
      );
    a.fin(
      "nose",
      s * 0.99,
      [
        [4.8, -0.53],
        [4.8, 0.68],
        [2.9, 0.65],
        [2.9, -0.56],
      ],
      "canard-sidewall",
    );
    a.rod(body, [s * 0.38, -0.5, -3.16], [s * 0.18, -0.33, 3.71]);
    a.rod(body, [s * 0.38, 0.2, -3.16], [s * 0.18, 0.31, 3.71]);
    a.wire(body, [s * 0.46, 0.99, -2.64], [s * 0.18, 0.31, 3.71]);
  }
  a.hull(
    body,
    [
      [3.26, 0.17, -0.34, 0.3],
      [-2.28, 0.34, -0.49, 0.19],
    ],
    linen,
    false,
  );
  a.hull(
    body,
    [
      [-2.25, 0.36, -0.54, 0.51],
      [-2.95, 0.36, -0.54, 0.51],
    ],
    "#a77c4b",
    false,
    [0],
  );
  a.gear(body, 0.68, -1.16, -2.63, 0.38, [0.3, -0.38, -2.13], [0.34, -0.36, -3.46]);
  pusherEngine(a, -4.58, 0.36, 0.99);
  for (const s of sides) a.rod(engine, [s * 0.24, -0.42, -3.03], [s * 0.23, 0.23, -4.09]);
}

export function muromets(a: PioneerAssembly) {
  a.hull(
    body,
    [
      [7.52, 0.48, -0.9, 0.1],
      [7.29, 0.78, -1.11, 0.61],
      [6.82, 0.91, -1.2, 1.08],
      [5.48, 0.93, -1.25, 1.07],
      [4.76, 0.94, -1.25, 0.86],
      [0.5, 0.89, -1.24, 0.69],
      [-2.47, 0.69, -1.05, 0.6],
      [-7.44, 0.32, -0.81, 0.38],
      [-9.12, 0.1, -0.61, 0.11],
    ],
    "#c5a780",
    false,
  );
  for (const s of sides) {
    const part = wingId(s);
    a.wing(part, s, pioneerWings.reference_ilya_muromets!.upper!);
    a.wing(part, s, pioneerWings.reference_ilya_muromets!.ribs);
    a.stays(
      s,
      [
        [0.94, 0.94],
        [2.35, 2.35],
        [4.02, 4.02],
        [5.91, 5.91],
        [7.62, 7.62],
        [10.03, 10.03],
      ],
      -0.98,
      1.66,
      6.61,
      4.72,
      0.08,
    );
    for (const z of [6.61, 4.72]) a.wire(part, [s * 10.03, -0.98, z], [s * 13.0, 1.65, z + 0.08]);
    a.wing(
      part,
      s,
      [
        [0.73, 1.08, -1.64, 0.12],
        [2.42, 1.07, -1.64, 0.12],
        [2.64, 0.98, -1.52, 0.12],
      ],
      "middle-plane",
    );
    a.wing(
      tail,
      s,
      [
        [0, -6.97, -9.12, -0.15],
        [2.91, -7.05, -9.12, -0.15],
        [3.62, -7.63, -8.99, -0.15],
      ],
      "tailplane",
    );
    a.fin(tail, s * 1.34, [
      [-7.78, 0.2],
      [-7.84, 1.39],
      [-8.05, 1.65],
      [-9.1, 1.65],
      [-9.44, 1.43],
      [-9.43, 0.51],
      [-9.22, -0.23],
      [-8.79, -0.55],
      [-8.07, -0.43],
    ]);
    for (const z of [6.46, 5.59, 4.58, 3.71, 2.86, 1.98]) {
      const x = z < 4 ? 0.925 : 0.945;
      a.box(body, [s * x, -0.06, z], [0.043, 0.55, 0.53], "#48585c", "cabin-windows");
    }
    for (const z of [1.24, 0.52, -0.18])
      a.ball(body, [s * (z > 0 ? 0.91 : 0.86), -0.06, z], [0.047, 0.18, 0.18], "#49585c", "portholes");
    a.box(body, [s * 0.68, 0.09, 7.15], [0.15, 0.53, 0.49], "#48585c", "windshield");
    a.rod(body, [s * 1.47, -1.94, 9.5], [s * 1.47, -2.1, 9.16], 0.075);
    a.rod(body, [s * 1.47, -2.1, 9.16], [s * 1.47, -2.08, 5.78], 0.075);
    a.rod(body, [s * 1.47, -2.07, 8.78], [s * 0.82, -0.75, 7.18], 0.05);
    for (const z of [1.04, -0.48]) a.rod(part, [s * 2.3, -1.55, z], [s * 2.3, 0.95, z], 0.045);
    a.rod(part, [s * 2.3, -1.55, 1.87], [s * 2.3, -1.56, -0.64]);
  }
  a.gear(body, 1.54, -1.98, 6.67, 0.37, [0.79, -0.79, 7.24], [0.83, -0.94, 5.85]);
  for (const [i, x] of [-6.77, -3.18, 3.18, 6.77].entries()) {
    const part = "engine_" + i;
    a.box(part, [x, -0.46, 6.17], [0.47, 0.55, 1.34], iron, "engine-block");
    for (const d of [5.75, 5.97, 6.19, 6.41]) a.rod(part, [x, -0.27, d], [x, 0.04, d], 0.12, iron, "cylinders");
    for (const s of sides) a.rod(part, [x + s * 0.46, -0.97, 5.72], [x + s * 0.17, -0.61, 6.53]);
    a.prop(part, [x, -0.34, 6.99], 1.32, 0.31 + i * 0.52);
  }
}
