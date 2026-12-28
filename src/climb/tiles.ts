import * as T from "three";

/** Cuts one big baked mesh into squares, so the phone draws only the part of
 * the hill it is looking at. Returns the squares. */
export function tiled(mesh: T.Mesh, size = 13) {
  const from = mesh.geometry.index
      ? mesh.geometry.toNonIndexed()
      : mesh.geometry,
    names = Object.keys(from.attributes),
    at = from.attributes.position,
    cells = new Map<string, number[]>();
  for (let i = 0; i < at.count; i += 3) {
    const key = [
      Math.floor((at.getX(i) + at.getX(i + 1) + at.getX(i + 2)) / 3 / size),
      Math.floor((at.getZ(i) + at.getZ(i + 1) + at.getZ(i + 2)) / 3 / size),
    ].join();
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key)!.push(i);
  }
  const tiles: T.Mesh[] = [];
  for (const corners of cells.values()) {
    const part = new T.BufferGeometry();
    for (const name of names) {
      const a = from.attributes[name],
        n = a.itemSize,
        out = new Float32Array(corners.length * 3 * n);
      corners.forEach((i, k) => {
        for (let j = 0; j < 3 * n; j++)
          out[k * 3 * n + j] = a.getComponent(i + Math.floor(j / n), j % n);
      });
      part.setAttribute(name, new T.BufferAttribute(out, n));
    }
    const tile = new T.Mesh(part, mesh.material);
    tile.castShadow = mesh.castShadow;
    tile.receiveShadow = mesh.receiveShadow;
    mesh.parent!.add(tile);
    tiles.push(tile);
  }
  mesh.geometry.dispose();
  mesh.removeFromParent();
  return tiles;
}
