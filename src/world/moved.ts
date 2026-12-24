import { group, land, plants, scene, type Node } from "./art";

// Build a piece of the game, then carry everything it made to a new place.
export function moved(
  make: () => void,
  x: number,
  y: number,
  z: number,
  keep = (_: Node) => true,
) {
  const layers = [scene, land, plants],
    counts = layers.map((l) => l.children.length);
  make();
  layers.forEach((layer, i) => {
    const added = layer.children.slice(counts[i]);
    if (!added.length) return;
    layer.remove(...added);
    const g = group(layer, x, y, z);
    g.add(...added.filter(keep));
  });
}
