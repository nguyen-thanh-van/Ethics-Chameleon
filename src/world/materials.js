import * as THREE from "three";

export function mat(color, opts = {}) {
  return new THREE.MeshStandardMaterial(
    Object.assign({ color, roughness: 0.7, metalness: 0, envMapIntensity: 0.5 }, opts)
  );
}
