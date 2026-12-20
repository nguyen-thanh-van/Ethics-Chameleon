import * as THREE from "three";
import { mat } from "../materials.js";

// Digital Extractivism: server racks + ore piles + conveyor of data cubes
export function buildExtractivism({ scene, box, cyl, rug, addColliderBox }) {
  const x = 20, z = 20;
  rug(x - 0.4, z + 0.6, 8, 8, 0x857668);
  // server racks
  for (let i = 0; i < 3; i++) {
    const rack = box(1, 3.4, 1.2, 0x2b2f36, x - 3 + i * 1.3, 1.7, z - 2);
    // ventilation slots and status lights on the side facing the room
    for (let k = 0; k < 8; k++)
      box(0.8, 0.07, 0.03, 0x4a515c, x - 3 + i * 1.3, 0.5 + k * 0.28, z - 2.61);
    for (let k = 0; k < 5; k++)
      box(0.1, 0.1, 0.03, 0x111111, x - 3.3 + i * 1.3 + k * 0.15, 3.0, z - 2.61, { emissive: (i + k) % 3 ? 0x2ecc71 : 0xf1c40f, emissiveIntensity: 1.5 });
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
  // glowing crystals between the rocks
  for (let i = 0; i < 7; i++) {
    const crystal = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.16 + Math.random() * 0.14),
      mat(0x3aa0d8, { roughness: 0.2, emissive: 0x1a7fc0, emissiveIntensity: 0.7, flatShading: true })
    );
    crystal.scale.y = 1.8;
    crystal.rotation.set(Math.random() * 0.6, Math.random() * 3, Math.random() * 0.6);
    crystal.position.set(x - 2.4 + Math.random() * 4.6, 0.25, z + 0.8 + Math.random() * 2);
    crystal.castShadow = true;
    scene.add(crystal);
  }
  // conveyor with data cubes
  box(4, 0.3, 0.9, 0x34495e, x, 0.6, z + 3.2);
  for (let i = 0; i < 5; i++)
    box(0.4, 0.4, 0.4, 0x3498db, x - 1.6 + i * 0.8, 0.95, z + 3.2, { emissive: 0x1a5276, emissiveIntensity: 0.4 });
  // pickaxe
  cyl(0.05, 0.05, 1.3, 0x8a5a2b, x - 2.8, 0.9, z + 2, {});
  addColliderBox(x, 0, z - 2, 4.5, 3.4, 1.5);
}
