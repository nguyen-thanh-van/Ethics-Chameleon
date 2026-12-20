import * as THREE from "three";
import { mat } from "../materials.js";
import { makeCheckerTexture } from "../textures.js";

// Planetary Boundaries: greenhouse plants + 9 concentric rings + globe
export function buildPlanetary({ scene, cyl }) {
  const x = 18, z = 8;
  // 9 concentric painted rings on floor
  for (let i = 9; i >= 1; i--) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(i * 0.42 - 0.04, i * 0.42, 40),
      new THREE.MeshStandardMaterial({ color: i > 6 ? 0xe74c3c : i > 3 ? 0xf39c12 : 0x27ae60, roughness: 1 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.02, z);
    scene.add(ring);
  }
  // globe in center
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.6, 20, 20), new THREE.MeshStandardMaterial({ map: makeCheckerTexture("#2980b9", "#27ae60", 6), roughness: 0.7 }));
  globe.position.set(x, 0.7, z); globe.castShadow = true; scene.add(globe);
  // plants around
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const px = x + Math.cos(a) * 3.6, pz = z + Math.sin(a) * 3.6;
    cyl(0.08, 0.08, 0.5, 0x6e471f, px, 0.25, pz);
    const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.35, 0.8, 8), mat(0x4a8c3a, { flatShading: true }));
    leaf.position.set(px, 0.8, pz); leaf.castShadow = true; scene.add(leaf);
  }
}
