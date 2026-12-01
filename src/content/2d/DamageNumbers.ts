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

const cornerDirections = [[-1, -1], [-1, 1], [1, -1], [1, 1]] as const;
const cornerIcons = cornerDirections.map(([dx, dy]) =>
  `<svg class="damage-corner" style="${dx < 0 ? "left" : "right"}:1.12em" viewBox="-8 -8 16 16">
    <path transform="scale(${-dx} ${-dy})" fill="#fff0c7" d="M7 -2 Q-6 -10 -7 -6 Q-8 -2 -1 7 Q-3 -1 7 -2Z"/></svg>`).join("");
const flare = '<path d="M1 24 Q18 23 21 17 Q23 23 31 24 Q23 25 21 31 Q18 25 1 24Z M12 44 Q8 47 8 42 Q9 39 24 31Z"/>';
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));

// Sample against combat time so pause and replay preserve the exact impact pose.
type ScaleKey = readonly [seconds: number, scale: number];
const cornerWaveSeconds = .34;
const numberScales: readonly (readonly ScaleKey[])[] = [
  [[0, 1]],
  [[0, 1], [.045, 1.55], [.13, 1]],
  [[0, .65], [.045, 1.78], [.13, .86], [.19, 1.08], [.26, 1]],
];
const flareStrike: readonly ScaleKey[] = [[0, .55], [.045, 2.35], [.15, .92], [.205, 1.06], [.28, 1]];
const partStrike: readonly ScaleKey[] = [[0, .65], [.075, 1.26], [.18, 1]];

function scaleAt(age: number, keys: readonly ScaleKey[], easeOutPower = 1) {
  for (let i = 1; i < keys.length; i++) {
    const [end, to] = keys[i];
    if (age <= end) {
      const [start, from] = keys[i - 1];
      const progress = clamp01((age - start) / (end - start));
      return from + (to - from) * (1 - (1 - progress) ** easeOutPower);
    }
  }
  return keys[keys.length - 1][1];
}

function makePopupNode(host: HTMLElement) {
  const node = document.createElement("div");
  node.className = "damage-popup";
  node.innerHTML = `<span class="damage-reading"><b></b><span class="damage-flare" aria-hidden="true">
    <svg viewBox="0 0 32 48" fill="#ffd56a">${flare}</svg><svg viewBox="0 0 32 48" fill="#ffd56a"><g transform="rotate(180 16 24)">${flare}</g></svg></span></span>
    <span class="damage-chance-wave">${cornerIcons}</span>
    <svg class="damage-plane" viewBox="-22 -15 44 30"><path fill="#fff0c7" d="M0 -15 Q3 -15 3 -6 H19 Q23 -6 21 -1 L3 2 L2 9 L7 12 V14 L0 13 L-7 14 V12 L-2 9 L-3 2 L-21 -1 Q-23 -6 -19 -6 H-3 Q-3 -15 0 -15Z"/><path fill="none" stroke="#ff8067" stroke-width="3.5"/></svg>`;
  host.append(node);
  return { node, reading: node.querySelector<HTMLElement>(".damage-reading")!, value: node.querySelector("b")!, corners: node.querySelector<HTMLElement>(".damage-chance-wave")!,
    cornerIcons: node.querySelectorAll<SVGSVGElement>(".damage-corner"),
    flare: node.querySelector<HTMLElement>(".damage-flare")!, plane: node.querySelector<SVGElement>(".damage-plane")!,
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
    const position = event.snapshot.position;
    if (!special && tier === 0 && last?.tier === 0 && !last.hit.vital && !last.hit.critical && !last.hit.disabled.length &&
        event.time - last.last < damageNumberProfile.mergeSeconds) {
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
      slot.node.dataset.tier = ["light", "medium", "heavy"][p.tier];
      const amount = Number(p.amount.toFixed(p.amount < 1 ? 2 : 1));
      slot.value.textContent = `−${amount}${p.count > 1 ? ` (${p.count})` : ""}`;
      const numberScale = scaleAt(age, numberScales[p.tier], 3);
      slot.reading.style.transform = `scale(${numberScale})`;
      const wave = clamp01(age / cornerWaveSeconds);
      slot.corners.style.opacity = p.hit.critical ? String(1 - wave * wave) : "0";
      if (p.hit.critical) {
        const expansion = 1 - (1 - wave) ** 2;
        const travel = .2 + .8 * expansion;
        slot.cornerIcons.forEach((icon, i) => {
          const [dx, dy] = cornerDirections[i];
          icon.style.transform = `translate(${dx * travel}em,${dy * travel}em) scale(${.25 + (4 - .25) * expansion})`;
        });
      }
      const flareAge = age - (p.hit.critical ? .065 : 0);
      slot.flare.style.opacity = p.hit.vital && flareAge >= 0 ? String(clamp01((.64 - flareAge) / .22)) : "0";
      // The reading moves both flare anchors with the type. Keep their burst size independent.
      slot.flare.style.setProperty("--flare-scale", String(scaleAt(flareAge, flareStrike, 3) / numberScale));
      slot.plane.style.display = p.hit.disabled.length ? "" : "none";
      slot.plane.style.transform = `translateX(-50%) scale(${scaleAt(age, partStrike)})`;
      slot.marks.setAttribute("d", p.hit.disabled.map(part => {
        const px = Math.abs(part.x) > .1 ? Math.sign(part.x) * 12 : 0;
        const py = px ? -2 : Math.sign(-part.z) * 7;
        return `M${px - 2} ${py + 3}l4 -6`;
      }).join(" "));
    });
  }
}
