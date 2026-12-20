import * as THREE from "three";
import { makeCheckerTexture } from "../textures.js";

// Metacrisis: toppled dominoes + tipping globe + warning papers
export function buildMetacrisis({ scene, box, cyl, addColliderBox }) {
  const x = 12, z = 0;
  // toppled dominoes in a row, progressively fallen
  for (let i = 0; i < 6; i++) {
    const d = box(0.6, 1.2, 0.18, 0xdad4c8, x - 2 + i * 0.7, 0.6, z);
    // dots
    d.rotation.x = i < 4 ? Math.PI / 2 - 0.1 : 0; // first ones fallen
    if (i < 4) { d.position.y = 0.1; d.position.z = z + 0.4 + i * 0.05; }
  }
  // tipping globe
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 24), new THREE.MeshStandardMaterial({ map: makeCheckerTexture("#2980b9", "#27ae60", 8), roughness: 0.7 }));
  globe.position.set(x + 2.5, 1.1, z + 1);
  globe.rotation.z = 0.5;
  globe.castShadow = true;
  scene.add(globe);
  cyl(0.6, 0.3, 0.4, 0x555555, x + 2.5, 0.4, z + 1); // tilted stand
  // warning papers pile
  for (let i = 0; i < 5; i++)
    box(0.7, 0.02, 0.9, 0xfff8e1, x - 2.5, 0.02 + i * 0.04, z + 1.5 + i * 0.03, {}).rotation.y = (Math.random() - 0.5) * 0.3;
  addColliderBox(x, 0, z, 1, 1.4, 1);
}
