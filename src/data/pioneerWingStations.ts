// Registered lower/main wing ribs in model metres, shared with the refit layout.
export type PioneerRib = [span: number, fore: number, aft: number, height: number];
export interface PioneerWing { ribs: PioneerRib[]; seam: number; offsetY: number; width: number; axis: "span" | "leading"; upper?: PioneerRib[]; upperOffset?: number; coupled?: boolean }
export const pioneerWings: Record<string, PioneerWing | undefined> = {
  reference_wright_flyer_1903: { axis: "leading", upperOffset: 1.08, width: 0.76, seam: 4.96, offsetY: -0.8, ribs: [
    [0, 0.75, -1.23, 0],
    [2.96, 0.75, -1.21, -0.04],
    [4.96, 0.75, -1.17, -0.14],
    [5.65, 0.75, -1.03, -0.21],
    [5.96, 0.72, -0.78, -0.235],
    [6.145, 0.45, -0.26, -0.25],
  ] },
  reference_bleriot_xi: { axis: "leading", width: 0.67, seam: 2.99, offsetY: 0, ribs: [
    [0.31, 2.78, 0.98, 0.12],
    [2.99, 2.78, 0.98, 0.265],
    [3.36, 2.77, 1.09, 0.285],
    [3.62, 2.7, 1.39, 0.297],
    [3.83, 2.51, 1.82, 0.305],
    [3.895, 2.26, 2.02, 0.31],
  ] },
  reference_etrich_taube: { axis: "span", width: 0.68, seam: 4.51, offsetY: 0, ribs: [
    [0.23, 3.7, 0.97, 0.15],
    [1.8, 3.68, 0.84, 0.16],
    [3.07, 3.67, 0.87, 0.17],
    [3.75, 3.69, 0.91, 0.17],
    [4.51, 3.71, 0.49, 0.18],
    [5.07, 3.31, 0.13, 0.18],
    [5.83, 2.5, -0.13, 0.18],
    [6.31, 1.76, -0.2, 0.18],
    [6.67, 1.27, -0.23, 0.18],
    [6.98, 0.79, 0.08, 0.17],
    [7.15, 0.58, 0.48, 0.16],
  ] },
  reference_santos_demoiselle: { axis: "leading", width: 1.11, seam: 2.26, offsetY: 0, ribs: [
    [0, 2.69, 0.94, 0.39],
    [1.14, 2.69, 0.94, 0.52],
    [1.15, 2.95, 0.94, 0.52],
    [2.745, 2.95, 0.96, 0.72],
  ] },
  reference_deperdussin_monocoque: { axis: "leading", width: 0.92, seam: 2.92, offsetY: 0, ribs: [
    [0.31, 2.47, 0.72, 0.06],
    [0.92, 2.29, 0.72, 0.06],
    [2.92, 2.29, 0.72, 0.08],
    [3.13, 2.29, 0.79, 0.08],
    [3.2, 2.12, 1.96, 0.08],
  ] },
  reference_voisin_iii: { axis: "leading", upper: [
      [0, 2.36, 0.82, 1.12],
      [4.35, 2.36, 0.82, 1.12],
      [7.23, 2.35, 0.65, 1.12],
      [7.37, 2.33, 0.75, 1.12],
    ], width: 1.68, seam: 6.7, offsetY: 0, ribs: [
    [0.35, 2.31, 0.75, -0.33],
    [4.1, 2.31, 0.75, -0.33],
    [6.7, 2.3, 0.6, -0.33],
    [6.83, 2.27, 0.71, -0.33],
  ] },
  reference_farman_mf11: { axis: "leading", upper: [
      [0, 2.32, 1.1, 1.16],
      [7.47, 2.32, 1.1, 1.16],
      [7.9, 2.28, 1.13, 1.16],
      [8.075, 2.13, 1.36, 1.16],
    ], width: 1.61, seam: 5.73, offsetY: 0, ribs: [
    [0, 2.31, 1.09, -0.56],
    [5.73, 2.31, 1.09, -0.56],
    [5.94, 2.23, 1.22, -0.56],
  ] },
  reference_caudron_g3: { axis: "leading", upper: [
      [0, 2.45, 1.6, 1.2],
      [0.41, 2.45, 1.61, 1.2],
      [0.62, 2.45, 0.84, 1.2],
      [5.76, 2.45, 0.84, 1.2],
      [6.22, 2.45, 0.89, 1.2],
      [6.7, 2.28, 1.36, 1.16],
    ], width: 1.11, seam: 3.64, offsetY: 0, ribs: [
    [0.42, 2.4, 0.87, -0.25],
    [3.64, 2.4, 0.87, -0.25],
    [3.85, 2.32, 1.02, -0.25],
  ] },
  reference_santos_14bis: { axis: "leading", coupled: true, upperOffset: .99, width: 1.76, seam: 3.97, offsetY: -0.57, ribs: [
    [0.46, -2.68, -4.78, 0],
    [2.21, -2.52, -4.62, 0.45],
    [3.97, -2.35, -4.45, 0.9],
    [5.73, -2.18, -4.28, 1.35],
  ] },
  reference_ilya_muromets: { axis: "leading", upper: [
      [0, 7.03, 4.3, 1.68],
      [11.9, 7.03, 4.3, 1.68],
      [13.06, 6.97, 4.31, 1.68],
      [13.5, 6.77, 4.54, 1.67],
    ], width: 1.71, seam: 9.91, offsetY: 0, ribs: [
    [0.76, 6.97, 4.56, -0.96],
    [9.91, 6.97, 4.56, -0.96],
    [10.64, 6.79, 4.61, -0.96],
  ] },
};
