import * as THREE from "three";
import { mat } from "../materials.js";

// Capabilities: shelf with tools, books, ladder
export function buildCapabilities({ scene, box, rug, addColliderBox }) {
  const x = 18, z = -18;
  rug(x, z + 0.8, 6.4, 4.6, 0xa9713f);
  // shelf frame (wood)
  box(3.4, 0.15, 1, 0x8a5a2b, x, 0.6, z);
  box(3.4, 0.15, 1, 0x8a5a2b, x, 1.7, z);
  box(3.4, 0.15, 1, 0x8a5a2b, x, 2.8, z);
  box(0.15, 3, 1, 0x6e471f, x - 1.7, 1.7, z);
  box(0.15, 3, 1, 0x6e471f, x + 1.7, 1.7, z);
  // books (colored)
  const bookCols = [0xc0392b, 0x2980b9, 0x27ae60, 0xf39c12, 0x8e44ad, 0x16a085];
  for (let i = 0; i < 6; i++)
    box(0.24, 0.62 + (i % 3) * 0.09, 0.6, bookCols[i], x - 1.4 + i * 0.28, 2.1 + (i % 3) * 0.045, z);
  for (let i = 0; i < 5; i++)
    box(0.24, 0.6 + (i % 2) * 0.12, 0.6, bookCols[(i + 2) % 6], x - 1.2 + i * 0.28, 0.98 + (i % 2) * 0.06, z);
  // tools on top shelf
  box(0.15, 0.7, 0.15, 0x555555, x - 1, 3.2, z); // hammer handle
  box(0.4, 0.18, 0.18, 0x333333, x - 1, 3.55, z);
  // ladder leaning
  const lad = new THREE.Group();
  for (let i = 0; i < 5; i++) {
    const rung = box(0.9, 0.06, 0.06, 0xb5793a, 0, i * 0.6 + 0.3, 0);
    lad.add(rung);
  }
  const railL = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3, 0.08), mat(0xb5793a));
  railL.position.set(-0.45, 1.5, 0); lad.add(railL);
  const railR = railL.clone(); railR.position.x = 0.45; lad.add(railR);
  lad.position.set(x + 2.6, 0, z + 1.5);
  lad.rotation.x = 0.12;
  scene.add(lad);
  addColliderBox(x, 0, z, 3.6, 3, 1.2);
}
