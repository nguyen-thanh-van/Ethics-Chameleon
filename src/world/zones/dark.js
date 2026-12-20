import * as THREE from "three";

// Dark Enlightenment: dark corner + black throne + downward lamp
export function buildDark({ scene, box, cyl, addColliderBox }) {
  const x = -21, z = 21;
  // throne
  box(1.6, 0.5, 1.6, 0x111114, x, 0.25, z);
  box(1.6, 2.6, 0.3, 0x0d0d10, x, 1.5, z - 0.65); // high back
  box(0.3, 1.2, 1.6, 0x0d0d10, x - 0.65, 0.9, z);
  box(0.3, 1.2, 1.6, 0x0d0d10, x + 0.65, 0.9, z);
  // spikes on top
  for (let i = -1; i <= 1; i++) cyl(0, 0.12, 0.6, 0x080808, x + i * 0.5, 3.0, z - 0.65);
  // downward lamp (dim red light)
  box(0.4, 0.15, 0.4, 0x222222, x, 5, z);
  cyl(0.05, 0.05, 1.5, 0x333333, x, 4.2, z);
  const lamp = new THREE.PointLight(0x662222, 5, 9, 2);
  lamp.position.set(x, 4.3, z);
  scene.add(lamp);
  const bulb = cyl(0.25, 0.35, 0.3, 0x552222, x, 4.6, z, { emissive: 0x441111, emissiveIntensity: 0.8 });
  addColliderBox(x, 0, z, 2, 3, 2);
}
