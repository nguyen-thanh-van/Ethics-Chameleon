import * as THREE from "three";

export function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial(
    Object.assign({ color, roughness: 0.8, metalness: 0.05 }, opts)
  );
}
