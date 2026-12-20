import * as THREE from "three";
import { mat } from "../materials.js";
import { signTexture } from "../textures.js";

// Moral Ambition: podium + golden trophy + ladder up
export function buildAmbition({ scene, box, cyl, rug, addColliderBox }) {
  const x = -13, z = 0;
  rug(x + 0.3, z, 8, 5, 0xc9a23a);
  // 3-step winner podium
  box(1.6, 1.8, 1.6, 0xf1c40f, x, 0.9, z); // center tallest (gold-ish)
  box(1.6, 1.2, 1.6, 0xbdc3c7, x - 1.7, 0.6, z);
  box(1.6, 0.8, 1.6, 0xcd7f32, x + 1.7, 0.4, z);
  // place numbers, front and back
  [["1", 0, 1.1, "#f1c40f"], ["2", -1.7, 0.7, "#bdc3c7"], ["3", 1.7, 0.45, "#cd7f32"]].forEach(([n, dx, y, bg]) => {
    [1, -1].forEach((side) => {
      const num = new THREE.Mesh(
        new THREE.PlaneGeometry(1.2, 0.6),
        new THREE.MeshStandardMaterial({ map: signTexture(n, bg, "#ffffff", 256, 128, 0.85), roughness: 0.7, envMapIntensity: 0.6 })
      );
      num.position.set(x + dx, y, z + side * 0.805);
      if (side < 0) num.rotation.y = Math.PI;
      scene.add(num);
    });
  });
  // trophy on top
  cyl(0.3, 0.15, 0.5, 0xd4af37, x, 2.1, z, { metalness: 0.9, roughness: 0.2 });
  cyl(0.06, 0.06, 0.3, 0xd4af37, x, 1.9, z, { metalness: 0.9, roughness: 0.2 });
  box(0.4, 0.2, 0.4, 0xd4af37, x, 1.85, z, { metalness: 0.9, roughness: 0.2 });
  // ladder up next to it
  const lad = new THREE.Group();
  for (let i = 0; i < 6; i++) lad.add(mkRung(i));
  function mkRung(i) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.06, 0.06), mat(0x95a5a6)); r.position.y = i * 0.5 + 0.3; return r; }
  const rl = new THREE.Mesh(new THREE.BoxGeometry(0.08, 3.2, 0.08), mat(0x95a5a6)); rl.position.set(-0.4, 1.6, 0); lad.add(rl);
  const rr = rl.clone(); rr.position.x = 0.4; lad.add(rr);
  lad.position.set(x + 2.6, 0, z - 0.5);
  scene.add(lad);
  addColliderBox(x, 0, z, 5, 2, 1.6);
}
