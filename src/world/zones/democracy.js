import * as THREE from "three";
import { signTexture } from "../textures.js";

// Digital Democracy: voting booth + ballot box + screen
export function buildDemocracy({ scene, box, rug, addColliderBox }) {
  const x = -6, z = 18;
  rug(x + 0.5, z, 6, 5, 0x5f7fae);
  // booth frame
  box(2.2, 0.1, 2.2, 0x888888, x, 0.05, z);
  box(0.1, 2.4, 2.2, 0x3a5b8c, x - 1.05, 1.2, z);
  box(0.1, 2.4, 2.2, 0x3a5b8c, x + 1.05, 1.2, z);
  box(2.2, 0.1, 0.1, 0x2c3e50, x, 2.4, z - 1.05);
  // curtain (blue) at front
  const cur = box(2.2, 1.8, 0.08, 0x3a5b8c, x, 1.5, z + 1.0, { roughness: 1 });
  // ballot box
  box(0.7, 0.7, 0.7, 0xecf0f1, x + 2, 0.35, z);
  box(0.3, 0.05, 0.05, 0x2c3e50, x + 2, 0.72, z); // slot
  // e-voting screen
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.2, 0.8),
    new THREE.MeshStandardMaterial({ map: signTexture("E-VOTING\n✓", "#0b1e3a", "#4af0c0"), emissive: 0x0a2540, emissiveIntensity: 0.6 })
  );
  screen.position.set(x, 1.5, z - 1.0);
  scene.add(screen);
  addColliderBox(x, 0, z, 2.4, 2.4, 2.4);
}
