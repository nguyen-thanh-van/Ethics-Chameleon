import * as THREE from "three";
import { createBatch } from "./batch.js";
import { mat } from "./materials.js";

// Benches and potted plants in the open areas, away from the hiding places.
const LEAF = new THREE.SphereGeometry(1, 12, 8);
const GREENS = [mat(0x6aa45a), mat(0x4c8a4a)];

export function buildDecor(world) {
  const leaves = createBatch();
  [[-7, -9, 0], [8, -10, 0], [-6, 9.5, 0], [8, 10, 0]].forEach(([x, z]) => bench(world, x, z));
  [[-23.3, -5], [-23.3, 5.5], [23.3, -9], [23.3, 1], [-13, 23.3], [13, 23.3], [9, -23.3], [-7.5, -23.3]]
    .forEach(([x, z]) => plant(world, leaves, x, z));
  leaves.addTo(world.scene, { castShadow: true });
}

function bench({ box, addColliderBox }, x, z) {
  for (let i = -1; i <= 1; i++) box(2.6, 0.1, 0.2, 0xa87848, x, 0.48, z + i * 0.24);
  [-1, 1].forEach((s) => box(0.1, 0.43, 0.64, 0x3f4650, x + s, 0.215, z, { metalness: 0.5, roughness: 0.4 }));
  addColliderBox(x, 0, z, 2.6, 0.5, 0.7);
}

function plant({ cyl, addColliderBox }, leaves, x, z) {
  cyl(0.5, 0.36, 0.8, 0xf1ece2, x, 0.4, z, { roughness: 0.4 });
  cyl(0.45, 0.45, 0.04, 0x4a3524, x, 0.8, z);
  for (let i = 0; i < 11; i++) {
    const angle = i * 2.4; // golden angle spreads the leaves evenly
    const tilt = 0.25 + (i % 4) * 0.2;
    const matrix = new THREE.Matrix4().makeTranslation(x, 0.8, z)
      .multiply(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(0, angle, tilt, "YXZ")))
      .multiply(new THREE.Matrix4().makeTranslation(0, 0.85, 0))
      .multiply(new THREE.Matrix4().makeScale(0.05, 0.85, 0.2));
    leaves.add(LEAF, GREENS[i % 2], matrix);
  }
  addColliderBox(x, 0, z, 1, 1, 1);
}
