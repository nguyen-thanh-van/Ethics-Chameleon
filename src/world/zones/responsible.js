import * as THREE from "three";
import { HALF } from "../../config.js";
import { mat } from "../materials.js";

// Responsible Innovation: workshop prototype + e-stop + cone + checklist
export function buildResponsible({ scene, box, cyl, rug, signOnWall, addColliderBox }) {
  const x = -18, z = 12;
  rug(x + 0.3, z + 0.2, 7, 5, 0xd08a4e);
  // workbench
  box(3, 1, 1.4, 0x9c6b3f, x, 0.5, z);
  // prototype (half-finished machine)
  box(0.8, 0.8, 0.8, 0x7f8c8d, x - 0.6, 1.4, z, { metalness: 0.4 });
  cyl(0.1, 0.1, 0.6, 0x555555, x + 0.2, 1.4, z);
  // e-stop button (red on yellow)
  cyl(0.25, 0.25, 0.15, 0xf1c40f, x + 0.9, 1.08, z);
  cyl(0.15, 0.15, 0.12, 0xc0392b, x + 0.9, 1.2, z, { emissive: 0x661111, emissiveIntensity: 0.4 });
  // safety cone
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 16), mat(0xe8781e));
  cone.position.set(x + 2.4, 0.4, z + 1.2); cone.castShadow = true; scene.add(cone);
  box(0.5, 0.05, 0.5, 0xe8781e, x + 2.4, 0.03, z + 1.2);
  cyl(0.16, 0.22, 0.16, 0xffffff, x + 2.4, 0.42, z + 1.2); // white stripe
  // checklist poster on the left wall, next to the workbench
  const checklist = signOnWall("CHECKLISTE\n☑ ☑ ☐", "#ffffff", "#2c3e50", -HALF + 0.26, 3.4, z, 2, 1.4);
  checklist.rotation.y = Math.PI / 2;
  addColliderBox(x, 0, z, 3.2, 1, 1.6);
}
