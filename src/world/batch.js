import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Merges many static pieces into one mesh per material, which is much cheaper
// to draw than one mesh each.
export function createBatch() {
  const byMaterial = new Map();
  return {
    // matrix: world transform of the piece
    add(geometry, material, matrix) {
      if (!byMaterial.has(material)) byMaterial.set(material, []);
      byMaterial.get(material).push(geometry.clone().applyMatrix4(matrix));
    },
    addTo(scene, { castShadow = false } = {}) {
      byMaterial.forEach((geometries, material) => {
        const mesh = new THREE.Mesh(mergeGeometries(geometries), material);
        mesh.castShadow = castShadow;
        mesh.receiveShadow = true;
        scene.add(mesh);
      });
    },
  };
}
