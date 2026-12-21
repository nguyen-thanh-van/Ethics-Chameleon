import * as THREE from "three";
import { mat } from "../materials.js";

// Meta-relationality: web of stretched strings connecting objects
export function buildMetarel({ scene, cyl, roundRug }) {
  const cx = 0, cz = 0;
  roundRug(cx, cz, 5, 0xd98aa6);
  // anchor pillars around center
  const anchors = [];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const ax = cx + Math.cos(a) * 4;
    const az = cz + Math.sin(a) * 4;
    const h = 2 + (i % 3);
    const pole = cyl(0.12, 0.12, h, 0x555555, ax, h / 2, az);
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 16), mat(0xc94f7c, { roughness: 0.35 }));
    knob.position.set(ax, h, az);
    knob.castShadow = true;
    scene.add(knob);
    anchors.push(new THREE.Vector3(ax, h, az));
  }
  // strings between anchors and to center
  const center = new THREE.Vector3(cx, 1.6, cz);
  const lineMat = new THREE.LineBasicMaterial({ color: 0xc94f7c });
  const pts = [];
  for (let i = 0; i < anchors.length; i++) {
    pts.push(anchors[i].clone(), center.clone());
    pts.push(anchors[i].clone(), anchors[(i + 2) % anchors.length].clone());
  }
  const g = new THREE.BufferGeometry().setFromPoints(pts);
  scene.add(new THREE.LineSegments(g, lineMat));
}
