import * as THREE from "three";
import { mat } from "../materials.js";

// Giving Voice to Values: lectern + mic + megaphone + stage
export function buildGVV({ scene, box, cyl, rug, addColliderBox }) {
  const x = 6, z = 18;
  rug(x, z - 0.6, 7, 5.4, 0xa8543f);
  // stage
  box(2, 0.2, 0.5, 0x8c5a30, x, 0.1, z - 2.2); // step
  box(5, 0.4, 3, 0x7a4a24, x, 0.2, z - 0.5);
  // lectern
  box(1, 1.3, 0.7, 0x7a4a24, x, 1.05, z);
  box(1.1, 0.1, 0.8, 0x5e3818, x, 1.7, z); // slanted top
  // mic
  cyl(0.03, 0.03, 0.8, 0x222222, x, 2.1, z + 0.1);
  const micHead = new THREE.Mesh(new THREE.SphereGeometry(0.1, 12, 12), mat(0x111111));
  micHead.position.set(x, 2.5, z + 0.1); scene.add(micHead);
  // megaphone
  const meg = cyl(0.3, 0.12, 0.5, 0xe74c3c, x + 1.5, 1.2, z + 0.3, {});
  meg.rotation.z = Math.PI / 2;
  addColliderBox(x, 0, z, 1.4, 2, 1.2);
}
