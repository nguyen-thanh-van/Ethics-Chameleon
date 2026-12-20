import * as THREE from "three";
import { globeTexture } from "../textures.js";

// Metacrisis: toppled dominoes + tipping globe + warning papers
export function buildMetacrisis({ scene, box, cyl, rug, addColliderBox }) {
  const x = 12, z = 0;
  rug(x, z + 0.6, 8, 5.4, 0xb9ad97);
  // toppled dominoes in a row, progressively fallen
  for (let i = 0; i < 6; i++) {
    const d = box(0.6, 1.2, 0.18, 0xdad4c8, x - 2 + i * 0.7, 0.6, z);
    // dots and middle line
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.1), new THREE.MeshStandardMaterial({ map: dominoTexture(i + 1), roughness: 0.5 }));
    face.position.z = 0.095;
    d.add(face);
    d.rotation.x = i < 4 ? Math.PI / 2 - 0.1 : 0; // first ones fallen
    if (i < 4) { d.position.y = 0.1; d.position.z = z + 0.4 + i * 0.05; }
  }
  // tipping globe
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.9, 40, 28), new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.7 }));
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

function dominoTexture(n) {
  const c = document.createElement("canvas"); c.width = 128; c.height = 256;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#dad4c8"; ctx.fillRect(0, 0, 128, 256);
  ctx.fillStyle = "#3b3630"; ctx.fillRect(14, 126, 100, 4);
  const spots = [[[0, 0]], [[-1, -1], [1, 1]], [[-1, -1], [0, 0], [1, 1]], [[-1, -1], [1, -1], [-1, 1], [1, 1]],
    [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]]];
  [[n, 64], [(n % 6) + 1, 192]].forEach(([count, cy]) => {
    spots[count - 1].forEach(([dx, dy]) => { ctx.beginPath(); ctx.arc(64 + dx * 32, cy + dy * 36, 10, 0, Math.PI * 2); ctx.fill(); });
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
