import * as THREE from "three";
import { HALF } from "../../config.js";
import { targetTexture } from "../textures.js";

// Alignment: robot arm + off-target dartboard
export function buildAlignment({ scene, box, cyl, rug, signOnWall, addColliderBox }) {
  const x = -18, z = -14;
  rug(x, z, 5, 5, 0x8d9cab);
  // base
  box(1.4, 0.4, 1.4, 0x556070, x, 0.2, z);
  // arm segments (metallic grey)
  const s1 = cyl(0.22, 0.22, 2.4, 0x9aa3ad, x, 1.4, z, { metalness: 0.7, roughness: 0.35 });
  const j = box(0.5, 0.5, 0.5, 0x6f7885, x, 2.6, z, { metalness: 0.6 });
  const s2 = cyl(0.18, 0.18, 2.2, 0x9aa3ad, x + 0.9, 3.1, z, { metalness: 0.7, roughness: 0.35 });
  s2.rotation.z = -Math.PI / 3;
  // gripper at the end of the arm
  box(0.5, 0.3, 0.5, 0x556070, x + 1.95, 3.7, z, { metalness: 0.6, roughness: 0.35 }).rotation.z = -Math.PI / 3;
  [-0.16, 0.16].forEach((dz) => {
    box(0.5, 0.1, 0.1, 0x9aa3ad, x + 2.3, 3.9, z + dz, { metalness: 0.7, roughness: 0.35 }).rotation.z = Math.PI / 6;
  });
  // dartboard on back wall, slightly offset
  const board = new THREE.Mesh(
    new THREE.CircleGeometry(1.1, 48),
    new THREE.MeshStandardMaterial({ map: targetTexture(), roughness: 0.8 })
  );
  board.position.set(x + 3.5, 3.4, -HALF + 0.25);
  scene.add(board);
  // darts stuck NEXT to board (missed)
  for (let i = 0; i < 4; i++) {
    const dart = cyl(0.03, 0.03, 0.5, 0x2c3e50, x + 3.5 + 1.6 + i * 0.15, 3.0 + i * 0.2, -HALF + 0.35, { metalness: 0.5 });
    dart.rotation.x = Math.PI / 2;
  }
  signOnWall("Ausrichtung?", "#2c3e50", "#f1c40f", x + 3.5, 5.2, -HALF + 0.26, 2.4, 0.7);
  addColliderBox(x, 0, z, 2.5, 3, 2.5);
}
