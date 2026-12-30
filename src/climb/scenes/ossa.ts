import { human } from "../../people/actors";
import { bake, ball, cos, cyl, group, sin, stick, tau } from "../../world/art";
import { dressed } from "../farmday";

/** The changes of cloth that make a maid into Ossa. The journal uses them too. */
export const HER_CLOTH: [was: string, now: string][] = [
  ["#ba5727", "#34b39c"],
  ["#dd8b37", "#f6e6c2"],
  ["#862426", "#d8433c"],
];

/** The girl who sells baskets (issue #171). Nobody else on the farm wears green
 * or carries a stack of baskets, so she can be told apart from the ledge. */
export function ossa() {
  const person = human("maid");
  for (const [was, now] of HER_CLOTH) dressed(person, was, now);
  person.root.scale.multiplyScalar(0.95);
  person.root.name = "ossa";
  // A red scarf over her hair, tied at the back.
  const scarf = group(person.head);
  ball(scarf, "#d8433c", 0, 0.24, -0.09, 0.5, 0.33, 0.49);
  ball(scarf, "#b8322f", 0, 0.02, -0.52, 0.17, 0.15, 0.13);
  ball(scarf, "#d8433c", 0.07, -0.2, -0.55, 0.1, 0.22, 0.07);
  bake(scarf, undefined, false);
  // Her wares, on her back while she walks and on the ground while she sits.
  const pack = group(person.root, 0, 0.92, -0.62);
  for (const [y, wide, tall] of [[0, 0.36, 0.44], [0.4, 0.31, 0.36], [0.72, 0.26, 0.3]]) {
    cyl(pack, "#c08f45", 0, y, 0, wide, wide * 0.78, tall, 10);
    cyl(pack, "#6b4425", 0, y + tall / 2 - 0.03, 0, wide + 0.03, wide + 0.02, 0.07, 10);
    for (let i = 0; i < 8; i++)
      ball(pack, "#e8c883", wide * 0.93 * cos((i / 8) * tau), y, wide * 0.93 * sin((i / 8) * tau), 0.05, tall * 0.4, 0.05);
  }
  for (const s of [-1, 1]) stick(pack, "#6b4425", [s * 0.2, 0.3, 0.2], [s * 0.27, 0.46, 0.62], 0.035);
  bake(pack, undefined, false);
  person.root.traverse((part) => (part.castShadow = false));
  return { person, pack };
}
export type Ossa = ReturnType<typeof ossa>;
