import * as THREE from "three";
import { mat } from "../materials.js";

// Digital Extractivism: server racks + ore piles + conveyor of data cubes
export function buildExtractivism({ scene, box, cyl, addColliderBox }) {
  const x = 20, z = 20;
  // server racks
  for (let i = 0; i < 3; i++) {
    const rack = box(1, 3.4, 1.2, 0x2b2f36, x - 3 + i * 1.3, 1.7, z - 2);
    // blinking lights
    for (let k = 0; k < 6; k++)
      box(0.08, 0.08, 0.02, k % 2 ? 0x2ecc71 : 0xf1c40f, x - 3 + i * 1.3 - 0.3 + (k % 3) * 0.3, 2.5 - Math.floor(k / 3) * 0.4, z - 1.4, { emissive: k % 2 ? 0x2ecc71 : 0xf1c40f, emissiveIntensity: 1 });
  }
  // ore piles (rock)
  for (let i = 0; i < 6; i++) {
    const r = 0.4 + Math.random() * 0.4;
    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), mat(0x5c5148, { roughness: 1, flatShading: true }));
    rock.position.set(x - 2 + Math.random() * 4, r * 0.6, z + 1 + Math.random() * 2);
    rock.castShadow = true;
    scene.add(rock);
  }
  // conveyor with data cubes
  box(4, 0.3, 0.9, 0x34495e, x, 0.6, z + 3.2);
  for (let i = 0; i < 5; i++)
    box(0.4, 0.4, 0.4, 0x3498db, x - 1.6 + i * 0.8, 0.95, z + 3.2, { emissive: 0x1a5276, emissiveIntensity: 0.4 });
  // pickaxe
  cyl(0.05, 0.05, 1.3, 0x8a5a2b, x - 2.8, 0.9, z + 2, {});
  addColliderBox(x, 0, z - 2, 4.5, 3.4, 1.5);
}
