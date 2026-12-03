import * as THREE from "three";
import type { WeaponGuide } from "../../simulation/WeaponGuides";
import type { ContentCatalog } from "./ContentCatalog";

// p is the horizontal displacement from the mount in units of weapon range.
const vertexShader = `
varying vec2 p;
uniform vec4 bounds;
void main() {
  p = mix(bounds.xy, bounds.zw, vec2(1.-uv.x,uv.y));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p.x, 0., p.y, 1.);
}`;
const fragmentShader = `
varying vec2 p;
uniform float halfArc, bearing, turret, ammo, reload, heat, hot, cooling, fade, hostile;
float stroke(float distance, float width) {
  float aa = max(fwidth(distance), .002);
  return 1. - smoothstep(width, width + aa, abs(distance));
}
void main() {
  float r = length(p);
  float angle = atan(p.x, p.y);
  float gap = abs(angle) - halfArc;
  float inside = step(gap, .0);
  float rim = stroke(r - 1., .0015) * inside;
  float side = halfArc < 3.14 && abs(gap) < 1.57 && r < 1.
    ? stroke(sin(gap)*r, .001) : 0.;
  vec3 normal = mix(vec3(.67,.82,.78),vec3(.84,.69,.61),hostile);
  vec3 color = normal;
  float outlineOpacity = mix(1., .70, hostile);
  float alpha = max(.36 * rim, .23 * side) * outlineOpacity;
  vec3 warm = vec3(.98,.40,.32);
  if (heat >= 0.) {
    float radius = mix(1., .09, turret);
    float region = mix(inside, 1., turret) * step(r, radius);
    float fraction = r / radius;
    if (region > 0. && (fraction <= heat || hot > .5 || fade > .0)) {
      bool red = hot > .5 || fraction > heat;
      color = red ? warm : normal;
      alpha = max(alpha, red ? .23 * max(hot,fade) : .13);
    }
    if (cooling > .5 && heat > .0 && mix(inside,1.,turret) * stroke(r-radius*heat,.0015) > .45) {
      color = vec3(.95); alpha = .68;
    }
  }
  float barrelAngle = atan(sin(angle-bearing),cos(angle-bearing));
  if (turret > .5 && abs(barrelAngle)<1.57 && r < (ammo < 0. ? 1. : .954)) {
    float dash = step(.42,fract(r*18.));
    alpha = max(alpha,.48 * dash * stroke(r*sin(barrelAngle),.001));
  }
  if (ammo >= 0.) {
    float cap = mix(halfArc,.16,turret);
    if (abs(barrelAngle) <= cap) {
      float width = abs(barrelAngle) < cap*ammo ? .007 : .0015;
      float mark = stroke(r-mix(1.,.97,turret),width);
      if (mark > .02) { color = mix(normal,vec3(.65),reload); alpha = max(alpha,.7*mark); }
    }
  }
  if (alpha < .008) discard;
  gl_FragColor = vec4(color,alpha);
}`;

export class WorldWeaponGuides {
  private readonly geometry;
  private readonly material;
  private readonly meshes: THREE.Mesh[] = [];
  constructor(private readonly scene: THREE.Scene, catalog: ContentCatalog) {
    this.geometry = catalog.geometry("weapon-guide/quad", () => new THREE.PlaneGeometry(2, 2));
    this.material = catalog.material("weapon-guide/ink", () => new THREE.ShaderMaterial({
      vertexShader, fragmentShader, transparent: true, depthTest: true, depthWrite: false, side: THREE.FrontSide,
      uniforms: { bounds: { value: new THREE.Vector4() }, ...Object.fromEntries(
        ["halfArc","bearing","turret","ammo","reload","heat","hot","cooling","fade","hostile"].map(key => [key,{value:0}])) },
    }));
  }

  update(player: WeaponGuide[], enemies: WeaponGuide[], offsetX: number, offsetZ: number) {
    const count = player.length + enemies.length;
    for (let i = 0; i < Math.max(count, this.meshes.length); i++) {
      let mesh = this.meshes[i];
      if (i >= count) { mesh.visible = false; continue; }
      const hostile = i >= player.length;
      const guide = hostile ? enemies[i-player.length] : player[i];
      if (!mesh) {
        mesh = new THREE.Mesh(this.geometry.value, this.material.value);
        mesh.onBeforeRender = () => this.prepare(mesh.userData.guide, mesh.userData.hostile);
        this.scene.add(mesh);
        this.meshes.push(mesh);
      }
      mesh.visible = true;
      mesh.userData.guide = guide;
      mesh.userData.hostile = hostile;
      mesh.position.set(guide.x + (hostile ? 0 : offsetX), guide.y, guide.z + (hostile ? 0 : offsetZ));
      mesh.rotation.y = guide.heading;
      mesh.scale.setScalar(guide.range);
    }
  }

  private prepare(g: WeaponGuide, hostile: boolean) {
    const material = this.material.value;
    const u = material.uniforms;
    const width = Math.sin(Math.min(Math.PI/2, g.halfAngle)) + .04;
    u.bounds.value.set(-width, Math.min(0, Math.cos(g.halfAngle))-.04, width, 1.04);
    u.halfArc.value = g.halfAngle;
    u.bearing.value = g.bearing - g.heading;
    u.turret.value = +g.turret;
    u.ammo.value = g.ammo ?? -1;
    u.reload.value = +g.reloading;
    u.heat.value = g.heat ?? -1;
    u.hot.value = +g.hot;
    u.cooling.value = +g.cooling;
    u.fade.value = g.releaseFade;
    u.hostile.value = +hostile;
    material.uniformsNeedUpdate = true;
  }

  dispose() {
    for (const mesh of this.meshes) mesh.removeFromParent();
    this.geometry.release();
    this.material.release();
  }
}

