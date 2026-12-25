import * as T from "three";

// Leaves between the camera and Odysseus fade softly round him, so that he is
// never lost behind a tree. The tree keeps its shape and its shadow.
const him = { value: new T.Vector3() },
  toCamera = { value: new T.Vector3(0, 28, 31).normalize() };

export function followHim(p: T.Vector3) {
  him.value.set(p.x, p.y + 0.95, p.z);
}
/** Teaches a material of leaves to let him show through. */
export function thinning(material: T.Material) {
  const before = material.onBeforeCompile;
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
  material.needsUpdate = true;
}
