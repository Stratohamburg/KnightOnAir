import type { CombatSnapshot, WorldEvent } from "../../simulation/types";
import { NodePool } from "./components";

export const damageNumberProfile = {
  capacity: 28, mergeSeconds: .18, normalSeconds: .78, specialSeconds: 1.06,
  mediumRatio: .07, heavyRatio: .18,
  colors: ["#fff0c7", "#ffca65", "#ff866f"], sizes: [17, 21, 26],
};

type Popup = {
  id: number; target: number | "player"; amount: number; count: number; tier: number;
  born: number; last: number; lifetime: number; lane: number;
  position: CombatSnapshot["position"]; hit: NonNullable<CombatSnapshot["aircraftHit"]>;
};
type Project = (x: number, y: number, z: number) => { x: number; y: number; visible: boolean };

const corners = '<path d="M19 9 Q6 0 5 5 Q4 10 11 18 Q9 10 19 9Z"/>';
const flare = '<path d="M1 24 Q18 23 21 17 Q23 23 31 24 Q23 25 21 31 Q18 25 1 24Z M12 44 Q8 47 8 42 Q9 39 24 31Z"/>';
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

function makePopupNode(host: HTMLElement) {
  const node = document.createElement("div");
  node.className = "damage-popup";
  node.innerHTML = `<svg viewBox="0 0 120 48" preserveAspectRatio="none" aria-hidden="true">
    <g class="damage-vital" fill="#fff0c7">${corners}<g transform="translate(120 0) scale(-1 1)">${corners}</g>
    <g transform="translate(0 48) scale(1 -1)">${corners}</g><g transform="translate(120 48) scale(-1 -1)">${corners}</g></g>
    <g class="damage-flare" fill="#ffd56a">${flare}<g transform="translate(120 48) scale(-1 -1)">${flare}</g></g></svg>
    <b></b><svg class="damage-plane" viewBox="-22 -15 44 30"><path fill="#fff0c7" d="M0 -15 Q3 -15 3 -6 H19 Q23 -6 21 -1 L3 2 L2 9 L7 12 V14 L0 13 L-7 14 V12 L-2 9 L-3 2 L-21 -1 Q-23 -6 -19 -6 H-3 Q-3 -15 0 -15Z"/><path fill="none" stroke="#ff8067" stroke-width="3.5"/></svg>`;
  host.append(node);
  return { node, value: node.querySelector("b")!, corners: node.querySelector<SVGGElement>(".damage-vital")!,
    flare: node.querySelector<SVGGElement>(".damage-flare")!, plane: node.querySelector<SVGElement>(".damage-plane")!,
    marks: node.querySelector(".damage-plane path:last-child")! };
}

export class DamageNumbers {
  private active: Popup[] = [];
  private serial = 0;
  private readonly pool: NodePool<ReturnType<typeof makePopupNode>>;
  constructor(host: HTMLElement) {
    this.pool = new NodePool(damageNumberProfile.capacity, () => makePopupNode(host),
      ({ node }, visible) => { node.hidden = !visible; });
  }

  consume(event: WorldEvent) {
    if (event.type !== "player_hit" && event.type !== "enemy_hit") return;
    const hit = event.snapshot.aircraftHit;
    if (!hit || event.amount <= 0) return;
    const target = event.type === "player_hit" ? "player" : event.enemyId;
    const ratio = event.amount / hit.maxHealth;
    const tier = Number(ratio >= damageNumberProfile.mediumRatio) + Number(ratio >= damageNumberProfile.heavyRatio);
    const special = hit.vital || hit.critical || hit.disabled.length > 0;
    const previous = this.active.filter(p => p.target === target && event.time - p.last < p.lifetime);
    const last = previous.at(-1);
    const position = event.snapshot.actorPose ?? event.snapshot.position;
    if (!special && tier === 0 && last?.tier === 0 && !last.hit.vital && !last.hit.critical && !last.hit.disabled.length &&
        event.time - last.born < damageNumberProfile.mergeSeconds) {
      last.amount += event.amount;
      last.count++;
      last.last = event.time;
      last.position = position;
      return;
    }
    this.active.push({ id: ++this.serial, target, tier, hit, position, amount: event.amount, count: 1,
      lane: last ? (last.lane + 1) % 3 : 0, born: event.time, last: event.time,
      lifetime: special ? damageNumberProfile.specialSeconds : damageNumberProfile.normalSeconds });
    if (this.active.length > damageNumberProfile.capacity) this.active.shift();
  }

  render(time: number, project: Project, cloud: (x: number, y: number, z: number) => boolean) {
    this.active = this.active.filter(p => time - p.last < p.lifetime);
    this.pool.update(this.active, (slot, p) => {
      const { x, y, z } = p.position;
      const point = project(x, y, z);
      slot.node.hidden = !point.visible;
      if (!point.visible) return;
      const age = Math.max(0, time - p.born);
      const progress = clamp01((time - p.last) / p.lifetime);
      const local = p.target === "player";
      const offsetX = (local ? 24 : 0) + [0, -24, 24][p.lane];
      const offsetY = (local ? 38 : -36) - 24 * progress - 12 * p.lane;
      slot.node.style.transform = `translate3d(${point.x + offsetX}px,${point.y + offsetY}px,0) translate(-50%,-50%)`;
      slot.node.style.opacity = String(clamp01((1 - progress) / .32) * (!local && cloud(x,y,z) ? .16 : 1));
      slot.node.style.color = damageNumberProfile.colors[p.tier];
      slot.node.style.fontSize = damageNumberProfile.sizes[p.tier] + "px";
      const amount = Number(p.amount.toFixed(p.amount < 1 ? 2 : 1));
      slot.value.textContent = `−${amount}${p.count > 1 ? " ×" + p.count : ""}`;
      slot.value.style.transform = `scale(${1 + .18 * Math.sin(Math.PI * clamp01(age / .17))})`;
      slot.corners.style.opacity = p.hit.vital ? "1" : "0";
      slot.corners.style.transform = `scale(${1 + .48 * (1 - clamp01(age / .15))})`;
      slot.flare.style.opacity = p.hit.critical ? String(clamp01((.64 - age) / .22)) : "0";
      slot.flare.style.transform = `scale(${.52 + .48 * clamp01((age - (p.hit.vital ? .065 : 0)) / .14)})`;
      slot.plane.style.display = p.hit.disabled.length ? "" : "none";
      slot.marks.setAttribute("d", p.hit.disabled.map(part => {
        const px = Math.abs(part.x) > .1 ? Math.sign(part.x) * 12 : 0;
        const py = px ? -2 : Math.sign(-part.z) * 7;
        return `M${px - 2} ${py + 3}l4 -6`;
      }).join(" "));
    });
  }
}
