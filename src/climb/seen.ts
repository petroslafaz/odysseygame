import * as T from "three";

// Leaves between the camera and Odysseus fade softly round him, so that he is
// never lost behind a tree. The tree keeps its shape and its shadow.
const him = { value: new T.Vector3() },
  toCamera = { value: new T.Vector3(0, 28, 31).normalize() };

// See-through leaves cost a phone far more than solid ones: it has to paint
// everything behind them too. So only the squares of leaves that can hide him
// are see-through, and the rest of the island's trees are solid.
type Leaves = {
  tile: T.Mesh;
  /** The square, grown by as far as the fade reaches. */
  reach: T.Box3;
  solid: T.Material;
  thin: T.Material;
};
export const leaves: Leaves[] = [];
const all = leaves,
  sight = new T.Ray(him.value, toCamera.value);

export function followHim(p: T.Vector3) {
  him.value.set(p.x, p.y + 0.95, p.z);
  for (const { tile, reach, solid, thin } of all)
    tile.material = sight.intersectsBox(reach) ? thin : solid;
}
/** Lets him show through these squares of leaves, which share a material. */
export function thinning(tiles: T.Mesh[]) {
  if (!tiles.length) return;
  const solid = tiles[0].material as T.Material,
    thin = seeThrough(solid);
  for (const tile of tiles) {
    tile.geometry.computeBoundingBox();
    // The fade is 2.2 wide, and the breeze moves the leaves a little.
    const reach = tile.geometry.boundingBox!.clone().expandByScalar(2.3);
    all.push({ tile, reach, solid, thin });
  }
  // Both kinds are then drawn once behind the loading screen, so that neither
  // is new in the middle of a walk.
  tiles[0].material = thin;
}
function seeThrough(leaves: T.Material) {
  const material = leaves.clone(),
    before = leaves.onBeforeCompile;
  material.onBeforeCompile = (s, renderer) => {
    before.call(material, s, renderer);
    Object.assign(s.uniforms, { him, toCamera });
    s.vertexShader =
      "varying vec3 leafAt;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n leafAt=(modelMatrix*vec4(position,1.)).xyz;",
      );
    s.fragmentShader =
      "varying vec3 leafAt;\nuniform vec3 him,toCamera;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec3 off=leafAt-him;
 float nearer=dot(off,toCamera);
 if(nearer>.5){
  diffuseColor.a*=.16+.84*smoothstep(.4,2.2,length(off-nearer*toCamera));
 }`,
      );
  };
  // The fade is true transparency, so it is smooth rather than dotted.
  material.transparent = true;
  // Otherwise three.js draws both sides of the leaves in turn, and prepares the
  // material again for each, on every frame.
  material.forceSinglePass = true;
  return material;
}
