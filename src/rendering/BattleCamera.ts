import { Box3, Vector3, type PerspectiveCamera } from "three";
import { RULES } from "../data/config";
import { clamp, damp, RAD } from "../services/Random";
import type { World } from "../simulation/World";
import type { WorldEvent } from "../simulation/types";
import { weaponEffectId } from "../content/fx/profiles";

/** Apply local offsets only after the normal cruise/bombing pose has been rebuilt. */
export class FlightCameraMotion {
  fovScale = 1;
  fovEnabled = true;
  maxPositionOffset = .9;
  maxRotationOffset = .16;
  maxFovOffset = 4;
  private impact = 0;
  private recoil = 0;
  private kickX = 0;
  private kickY = 0;
  private roll = 0;
  private windX = 0;
  private windY = 0;

  update(camera: PerspectiveCamera, world: World, dt: number, events: readonly WorldEvent[]) {
    if (world.phase !== "battle" && world.phase !== "bombing") {
      this.impact = this.recoil = this.roll = this.windX = this.windY = 0;
      return;
    }
    this.impact *= Math.exp(-dt * 14);
    this.recoil *= Math.exp(-dt * 27);
    for (const e of events) {
      if (e.type === "player_hit") {
        const strength = clamp(.09 + 3 * e.amount / world.player.maxHealth);
        this.impact = Math.max(this.impact, strength);
      }
      if (e.type === "weapon_fired" && e.owner === "player") {
        const strength = weaponEffectId(e.snapshot.weaponId, e.snapshot.damageType) === "machineGun" ? .22 : .6;
        if (strength >= this.recoil) {
          this.kickX = e.snapshot.direction.x;
          this.kickY = e.snapshot.direction.z;
          this.recoil = strength;
        }
      }
    }
    const p = world.player;
    const wind = world.wind.sample(p.x, p.z);
    const t = world.elapsed;
    const gust = Math.min(1, Math.abs(world.wind.gust) + .16);
    this.windX = damp(this.windX, clamp(wind.x, -1, 1) * gust * Math.sin(t * 1.4), 3, dt);
    this.windY = damp(this.windY, clamp(wind.z, -1, 1) * gust * Math.cos(t * 1.1), 3, dt);
    this.roll = damp(this.roll, p.bank, 5, dt);
    const background = 1 - .8 * this.impact;
    const kick = this.recoil * background;
    const translation = {
      x: .2 * this.roll + background * .18 * this.windX + .24 * kick * this.kickX,
      y: background * .13 * this.windY - .22 * kick * this.kickY + .24 * this.impact,
      z: .35 * kick + .65 * this.impact,
    };
    const translationLength = Math.hypot(translation.x, translation.y, translation.z);
    if (translationLength > this.maxPositionOffset) {
      const scale = this.maxPositionOffset / translationLength;
      translation.x *= scale;
      translation.y *= scale;
      translation.z *= scale;
    }
    camera.translateX(translation.x);
    camera.translateY(translation.y);
    camera.translateZ(translation.z);
    const rotation = {
      x: .027 * kick + .034 * this.impact,
      y: .012 * background * this.windX,
      z: .062 * this.roll + .016 * background * this.windY,
    };
    const rotationLength = Math.hypot(rotation.x, rotation.y, rotation.z);
    if (rotationLength > this.maxRotationOffset) {
      const scale = this.maxRotationOffset / rotationLength;
      rotation.x *= scale;
      rotation.y *= scale;
      rotation.z *= scale;
    }
    camera.rotateX(rotation.x);
    camera.rotateY(rotation.y);
    camera.rotateZ(rotation.z);
    if (this.fovEnabled && this.fovScale !== 0)
      camera.fov += clamp(this.fovScale * (1.6 * this.impact + .25 * kick), -this.maxFovOffset, this.maxFovOffset);
    camera.updateProjectionMatrix();
    camera.updateMatrixWorld();
  }
}

export function frameBattleCamera(
  camera: PerspectiveCamera,
  x: number,
  z: number,
  bombingBlend: number,
) {
  const cruise = RULES.camera;
  const bombing = cruise.bombing;
  const pitch = (cruise.pitch + (bombing.pitch - cruise.pitch) * bombingBlend) * RAD;
  const distance = cruise.distance + (bombing.distance - cruise.distance) * bombingBlend;
  const fov = cruise.fov + (bombing.fov - cruise.fov) * bombingBlend;
  if (camera.fov !== fov) {
    camera.fov = fov;
    camera.updateProjectionMatrix();
  }
  const aspectScale = camera.aspect < 0.55 ? 1.12 : 1;
  camera.position.set(
    x,
    RULES.flightAltitude + Math.sin(pitch) * distance * aspectScale,
    z - Math.cos(pitch) * distance * aspectScale,
  );
  camera.lookAt(x, RULES.flightAltitude, z);
  camera.updateMatrixWorld();
}

export class UpgradeCamera {
  private readonly focus = new Vector3();
  private readonly target = new Vector3();
  private readonly right = new Vector3();
  private readonly up = new Vector3();
  private readonly forward = new Vector3();
  private distance = 0;
  private amount = 0;

  reset() {
    this.amount = 0;
  }

  update(
    camera: PerspectiveCamera, x: number, z: number, dt: number,
    bounds?: { aircraft: Box3; affected: Box3 }, shake = 0,
  ) {
    if (!bounds && this.amount === 0) return;
    this.forward.set(0, 0, -1).applyQuaternion(camera.quaternion);
    this.up.set(0, 1, 0).applyQuaternion(camera.quaternion);
    this.right.set(1, 0, 0).applyQuaternion(camera.quaternion);
    const center = new Vector3(x, RULES.flightAltitude, z);
    const baseDistance = camera.position.distanceTo(center);
    const halfFov = Math.tan(camera.fov * RAD / 2);
    if (bounds && !bounds.aircraft.isEmpty()) {
      const { aircraft, affected } = bounds;
      aircraft.getCenter(this.target);
      const size = aircraft.getSize(new Vector3());
      if (!affected.isEmpty()) {
        const part = affected.getCenter(new Vector3());
        const edge = part.distanceTo(this.target);
        this.target.lerp(part, clamp(edge / (4.5 * Math.max(.7, camera.aspect)), .22, .86));
      }
      const focusRadius = affected.isEmpty() ? 0 : affected.getSize(new Vector3()).length() * .5;
      const fitWidth = (size.x * .5) / (halfFov * camera.aspect * 1.15);
      const fitHeight = (size.y + size.z * Math.abs(this.up.z)) * .5 / (halfFov * .5);
      const fitPart = focusRadius / (halfFov * Math.min(camera.aspect, .7) * .72);
      const desired = Math.max(baseDistance * .48, Math.min(baseDistance * .95, Math.max(fitWidth, fitHeight)), fitPart);
      this.target.addScaledVector(this.up, -.34 * halfFov * desired);
      if (this.amount === 0) {
        this.focus.copy(this.target);
        this.distance = desired;
      } else {
        this.focus.lerp(this.target, 1 - Math.exp(-7 * dt));
        this.distance = damp(this.distance, desired, 7, dt);
      }
    }
    this.amount = damp(this.amount, bounds ? 1 : 0, 6.5, dt);
    if (!bounds && this.amount < .002) this.amount = 0;
    camera.position.lerp(this.target.copy(this.focus).addScaledVector(this.forward, -this.distance), this.amount);
    camera.position.addScaledVector(this.right, shake);
    camera.updateMatrixWorld();
  }
}
