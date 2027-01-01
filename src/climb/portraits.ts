import * as T from "three";
import { scene } from "../world/art";
import { human } from "../people/actors";
import { athena } from "../people/athena";
import { oldHound } from "../people/oldHound";
import { dressed } from "./farmday";
import { HER_CLOTH } from "./scenes/ossa";

// The faces in the journal (issue #150), drawn from the figures the game walks
// about with, so there is no second set of pictures to keep. Each is built the
// first time it is looked at. They have a small canvas of their own, which draws
// only when someone is shown or turned.

type Role = Parameters<typeof human>[0];
/** Which figure each person in climb.ink has. The changes of cloth are the ones
 * the scenes make: farmday.ts and fireside.ts. */
const FIGURES: Record<string, [Role, ...cloth: [was: string, now: string][]]> =
  {
    penelope: ["queen"],
    telemachus: ["son"],
    eumaeus: ["farmer"],
    suitors: ["guest"],
    melanthius: ["goatherd"],
    medon: ["medon"],
    antinous: ["antinous"],
    melantho: ["maid", ["#ba5727", "#97295e"]],
    irus: ["trader"],
    nurse: ["nurse", ["#477d86", "#8fae4a"], ["#234658", "#4c6b2c"]],
    ossa: ["maid", ...HER_CLOTH],
    farmhand: ["hand", ["#ffc363", "#7fa06a"]],
    herdsman: ["hand"],
    woman: ["maid"],
    goat_boy: ["hand"],
    weaver: ["weaver"],
    baker: ["baker"],
    lad: ["hand"],
  };
const CHILDREN = ["goat_boy", "lad"];

function build(id: string): T.Object3D | undefined {
  const before = scene.children.length;
  let figure: T.Object3D | undefined;
  if (id === "athena") figure = athena().root;
  else if (id === "argos") {
    const lies = oldHound({ x: 0, y: 0, z: 0, turn: 0, scale: 1 });
    figure = scene.children[before];
    // He lifts his head, as he did for his master.
    lies(0, 5, 1, false);
  } else if (FIGURES[id]) {
    const [role, ...cloth] = FIGURES[id],
      who = human(role);
    for (const [was, now] of cloth) dressed(who, was, now);
    who.pose(0, 0, 0.5);
    if (CHILDREN.includes(id)) who.root.scale.setScalar(0.7);
    figure = who.root;
  }
  // The builders put what they make on the island. It must not stay there.
  for (const made of scene.children.slice(before)) made.removeFromParent();
  if (!figure) return undefined;
  figure.position.set(0, 0, 0);
  figure.rotation.set(0, 0, 0);
  return figure;
}

const light = new T.DirectionalLight(0xfff0d7, 2.25),
  rim = new T.DirectionalLight(0xffe6c6, 1.25),
  room = new T.Scene(),
  cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 40);
light.position.set(4, 7, 5);
rim.position.set(-4, 3, -4);
room.add(new T.HemisphereLight(0xfff9ef, 0xf6cbb2, 1.8), light, rim);

const built = new Map<
  string,
  { figure: T.Object3D; box: T.Box3 } | undefined
>();
let renderer: T.WebGLRenderer | undefined;

/** Draws someone on a canvas on the page: the face, or the whole figure turned
 * by an angle. False if there is nobody to draw. */
export function portrait(
  id: string,
  to: HTMLCanvasElement,
  view: "face" | "whole",
  turn = 0.42,
): boolean {
  if (!built.has(id)) {
    const figure = build(id);
    built.set(
      id,
      figure && { figure, box: new T.Box3().setFromObject(figure) },
    );
  }
  const who = built.get(id);
  if (!who) return false;
  if (!renderer) {
    try {
      renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      // The game has a canvas already, and a phone may refuse a second one.
      return false;
    }
    renderer.setClearColor(0, 0);
  }
  const { width, height } = to,
    { min, max } = who.box,
    hound = id === "argos",
    face = view === "face" && !hound;
  // Everyone is drawn to one scale, so a child stands lower than a man.
  const tall = face
      ? 1.35 * who.figure.scale.x
      : hound
        ? 1.9
        : Math.max(2.75, max.y * 1.14),
    middle = face
      ? max.y - 0.6 * who.figure.scale.x
      : hound
        ? (min.y + max.y) / 2
        : tall / 2 - 0.17;
  cam.top = tall / 2;
  cam.bottom = -tall / 2;
  cam.right = (tall / 2) * (width / height);
  cam.left = -cam.right;
  const down = face ? 0.1 : 0.17;
  cam.position.set(0, middle + 20 * Math.sin(down), 20 * Math.cos(down));
  cam.lookAt(0, middle, 0);
  cam.updateProjectionMatrix();
  who.figure.rotation.y = turn;
  room.add(who.figure);
  renderer.setSize(width, height, false);
  renderer.render(room, cam);
  room.remove(who.figure);
  const paper = to.getContext("2d")!;
  paper.clearRect(0, 0, width, height);
  paper.drawImage(renderer.domElement, 0, 0);
  return true;
}
