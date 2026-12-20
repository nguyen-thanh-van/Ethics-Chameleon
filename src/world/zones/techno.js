import * as THREE from "three";
import { HALF } from "../../config.js";
import { mat } from "../materials.js";

// Techno-Optimism: shiny corner + rocket + neon sign + rising chart posters
export function buildTechno({ scene, box, cyl, rug, signOnWall, addColliderBox }) {
  const x = -20, z = -21;
  rug(x + 1.2, z, 5.4, 5, 0x9fc7cf);
  // toy rocket
  const rk = new THREE.Group();
  const body = cyl(0.5, 0.5, 2.2, 0xdfeaf2, 0, 1.1, 0, { metalness: 0.9, roughness: 0.15 }); rk.add(body);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.5, 0.9, 20), mat(0xe74c3c, { metalness: 0.6 })); nose.position.y = 2.65; rk.add(nose);
  for (let i = 0; i < 3; i++) { const fin = box(0.1, 0.7, 0.5, 0xe74c3c, 0, 0.4, 0); fin.position.set(Math.cos(i / 3 * Math.PI * 2) * 0.5, 0.4, Math.sin(i / 3 * Math.PI * 2) * 0.5); rk.add(fin); }
  const porthole = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), mat(0x4af0c0, { roughness: 0.1, emissive: 0x1a9a80, emissiveIntensity: 0.6 }));
  porthole.position.set(0.3, 1.6, 0.35); rk.add(porthole);
  rk.position.set(x + 1.5, 0, z);
  scene.add(rk);
  // launch pad
  box(1.6, 0.3, 1.6, 0x7f8c8d, x + 1.5, 0.15, z, { metalness: 0.5 });
  // neon sign
  signOnWall("THE FUTURE\nIS NOW", "#0b0f2a", "#4af0c0", x, 6, -HALF + 0.26, 4, 1.6);
  const neon = new THREE.PointLight(0x4af0c0, 16, 12, 2); neon.position.set(x, 5, z + 2); scene.add(neon);
  // rising stock chart posters
  const chart = new THREE.Mesh(new THREE.PlaneGeometry(2, 1.4),
    new THREE.MeshStandardMaterial({ map: chartTexture(), emissive: 0x113322, emissiveIntensity: 0.3 }));
  chart.position.set(-HALF + 0.26, 3.5, z + 5); chart.rotation.y = Math.PI / 2; scene.add(chart);
  addColliderBox(x + 1.5, 0, z, 2, 3, 2);
}

function chartTexture() {
  const c = document.createElement("canvas"); c.width = 256; c.height = 180;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#0b1220"; ctx.fillRect(0, 0, 256, 180);
  ctx.strokeStyle = "#2ecc71"; ctx.lineWidth = 5; ctx.beginPath();
  ctx.moveTo(10, 160); [40, 60, 100, 90, 140, 120, 200, 40].forEach((y, i) => ctx.lineTo(10 + i * 35, y));
  ctx.stroke();
  ctx.fillStyle = "#2ecc71"; ctx.font = "bold 28px sans-serif"; ctx.fillText("↑ +420%", 20, 40);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
