import * as T from "three";
import { flame } from "./lantern";
import { dusk } from "../lighting";
import { clamp, cos, randomSequence, scene, sin, time } from "../world/art";
import { farm, ground } from "./land";
import { yard } from "./scenery";

// The day goes on as he climbs: noon on the sand, late gold at the farm. It
// follows how high he stands and never a clock, so nobody is hurried. Night
// comes only when he settles by the fire, and then the sun comes up behind it.
export function daylight(sun: T.DirectionalLight) {
  const sky = scene.children.find(
      (o) => o instanceof T.HemisphereLight,
    ) as T.HemisphereLight,
    middle = sun.target.position,
    noon = new T.Vector3(-47, 86, 49),
    late = new T.Vector3(-84, 60, 36),
    early = new T.Vector3(76, 66, 34),
    from = new T.Vector3();
  const mix = (a: string, b: string) => {
    const x = new T.Color(a),
      y = new T.Color(b);
    return (into: T.Color, k: number) => into.copy(x).lerp(y, k);
  };
  const beam = mix("#ffe9c4", "#ffd293"),
    above = mix("#fff3ff", "#efdcf8"),
    below = mix("#ffd0bf", "#f3bf9f");
  const gold = { value: 0 };
  const sea = (scene.getObjectByName("sea") as T.Mesh)
    .material as T.ShaderMaterial;
  sea.uniforms.gold = gold;
  sea.fragmentShader = sea.fragmentShader
    .replace("uniform float t,dusk;", "uniform float t,dusk,gold;")
    .replace(
      "gl_FragColor=vec4(c,1.);",
      `c=mix(c,c*vec3(1.05,.84,.78)+vec3(.13,.045,.01),gold);
 c+=gold*vec3(.5,.27,.08)*smoothstep(.62,.95,noise(vec2(p.x*1.1+.3*t,p.y*7.)))*step(0.,f);
 gl_FragColor=vec4(c,1.);`,
    );

  // The hearth and the window are lit before he gets there.
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 64;
  const ctx = canvas.getContext("2d")!,
    fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, "#ffffff");
  fade.addColorStop(0.3, "#ffffff70");
  fade.addColorStop(1, "#ffffff00");
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 64, 64);
  const map = new T.CanvasTexture(canvas);
  const halo = (x: number, y: number, z: number, w: number, color: string) => {
    const m = new T.Sprite(
      new T.SpriteMaterial({
        map,
        color,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
        opacity: 0,
      }),
    );
    m.position.set(x, y, z);
    m.scale.setScalar(w);
    scene.add(m);
    return m;
  };
  const hearth = { x: yard.x + 6.17, y: farm.y + 0.5, z: yard.z - 6.94 };
  const fire = halo(hearth.x, hearth.y, hearth.z + 0.4, 5.2, "#ff8a2c"),
    door = halo(yard.x + 3.25, farm.y + 0.9, yard.z - 7.6, 3.6, "#ff9a35"),
    pane = halo(yard.x + 5.75, farm.y + 1.5, yard.z - 7.8, 3.4, "#ffae4a");
  const warmth = flame("#ff8b36", 8.5, 1.4);
  warmth.position.set(hearth.x, hearth.y + 0.7, hearth.z + 0.3);
  const rand = randomSequence(88);
  const sparks = Array.from({ length: 22 }, (_, i) => {
    const x = rand(11.5, 28),
      z = rand(-52, -35),
      m = halo(x, ground(x, z) + rand(0.5, 1.7), z, 0.3, "#fff08a"),
      y = m.position.y;
    return (t: number, k: number) => {
      m.visible = k > 0.01;
      if (!m.visible) return;
      m.position.set(
        x + 0.7 * sin(0.5 * t + i),
        y + 0.25 * cos(1.4 * t + i),
        z + 0.5 * cos(0.4 * t + i),
      );
      m.material.opacity = clamp(0.5 + 0.6 * cos(i * 13 + t * 1.7)) * k;
    };
  });

  const moonlight = new T.Color("#8fa8ff"),
    starlight = new T.Color("#5f6fc0"),
    shade = new T.Color("#3b3f78"),
    dawn = new T.Color("#ffd9bd");
  let k = -1,
    cast = -1,
    // How far into the night, and whether the sun has come round.
    n = 0,
    risen = false,
    // A cloud on its way over the sun, and how much of the sun it covers.
    cloudy = false,
    covered = 0,
    rested = 0;
  /** Says whether the shadows have moved enough to be drawn again. */
  return (dt: number, high: number, night = 0, morning = false) => {
    // A page opened at night is dark from the start.
    n = k < 0 ? night : n + (night - n) * (1 - Math.exp(-dt * 0.8));
    const turned = morning !== risen;
    risen = morning;
    dusk.value = n;
    const to = clamp((high - 0.6) / 11.6);
    k = k < 0 ? to : k + (to - k) * (1 - Math.exp(-dt * 0.9));
    const t = time.value,
      flicker = 0.9 + 0.06 * sin(9 * t) + 0.04 * cos(17 * t),
      dim = clamp((k - 0.45) / 0.5);
    from.copy(noon).lerp(risen ? early : late, k);
    beam(sun.color, k);
    if (risen) sun.color.lerp(dawn, k);
    sun.color.lerp(moonlight, n);
    sun.intensity = 2.45 + 0.6 * k - 2.15 * n;
    above(sky.color, k).lerp(starlight, n);
    below(sky.groundColor, k).lerp(shade, n);
    sky.intensity = 1.7 - 0.1 * k - 0.35 * n;
    gold.value = k * (1 - n) * (risen ? 0.5 : 1);
    fire.material.opacity = (0.5 + 0.25 * n) * dim * flicker;
    door.material.opacity = 0.5 * dim;
    pane.material.opacity = 0.6 * dim;
    warmth.intensity = (11 + 9 * n) * dim * flicker;
    for (const s of sparks) s(t, risen ? 0 : clamp((k - 0.8) / 0.2));
    // Moving the shadows little by little costs a late frame each time, and
    // makes everything on the screen twitch. So a cloud goes over the sun, and
    // they have moved on when it has passed.
    const off = Math.abs(k - cast);
    rested = Math.abs(to - k) < 0.02 ? rested + dt : 0;
    if (cast >= 0) {
      cloudy ||= turned || off > 0.5 || (off > 0.12 && rested > 1);
      covered = clamp(covered + (cloudy ? dt : -dt) / 1.4);
      const dark = covered * covered * (3 - 2 * covered);
      sun.shadow.intensity = 1 - dark;
      sun.intensity *= 1 - 0.25 * dark;
      if (!cloudy || covered < 1) return false;
      cloudy = false;
    }
    cast = k;
    sun.position.copy(middle).add(from);
    return true;
  };
}
