import * as THREE from "three";
import { mat } from "../materials.js";
import { globeTexture } from "../textures.js";

// Planetary Boundaries: greenhouse plants + 9 concentric rings + globe
export function buildPlanetary({ scene, cyl, roundRug }) {
  const x = 18, z = 8;
  roundRug(x, z, 4.9, 0x6f9a5c);
  // 9 concentric painted rings on floor
  for (let i = 9; i >= 1; i--) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(i * 0.42 - 0.07, i * 0.42, 72),
      new THREE.MeshStandardMaterial({ color: i > 6 ? 0xd9402f : i > 3 ? 0xf0a020 : 0xc8f0a8, roughness: 1 })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.045, z);
    scene.add(ring);
  }
  // globe in center
  const globe = new THREE.Mesh(new THREE.SphereGeometry(0.6, 40, 28), new THREE.MeshStandardMaterial({ map: globeTexture(), roughness: 0.7 }));
  globe.position.set(x, 0.7, z); globe.castShadow = true; scene.add(globe);
  // plants around
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const px = x + Math.cos(a) * 3.6, pz = z + Math.sin(a) * 3.6;
    cyl(0.24, 0.17, 0.36, 0xb8623c, px, 0.18, pz); // pot
    cyl(0.05, 0.06, 0.4, 0x6e471f, px, 0.5, pz);
    for (let k = 0; k < 3; k++) {
      const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.42 - k * 0.1, 0.5, 9), mat(k % 2 ? 0x5a9c46 : 0x4a8c3a, { flatShading: true }));
      leaf.position.set(px, 0.8 + k * 0.28, pz);
      leaf.rotation.y = k;
      leaf.castShadow = true;
      scene.add(leaf);
    }
  }
  // greenhouse frame
  const white = mat(0xf4f7f5, { roughness: 0.4 });
  const frame = (geometry, y, rx, rz) => {
    const m = new THREE.Mesh(geometry, white);
    m.position.set(x, y, z);
    m.rotation.set(rx, 0, rz);
    m.castShadow = true;
    scene.add(m);
    return m;
  };
  for (let i = 0; i < 4; i++)
    frame(new THREE.TorusGeometry(4.5, 0.05, 8, 48, Math.PI), 0, 0, 0).rotation.y = (i / 4) * Math.PI;
  [1.6, 3.1].forEach((y) =>
    frame(new THREE.TorusGeometry(Math.sqrt(4.5 * 4.5 - y * y), 0.035, 8, 64), y, Math.PI / 2, 0));
}
