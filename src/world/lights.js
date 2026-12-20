import * as THREE from "three";

export function buildLights(scene) {
  const amb = new THREE.HemisphereLight(0xffffff, 0xc9cfd6, 0.85);
  scene.add(amb);
  const dir = new THREE.DirectionalLight(0xfff4e0, 1.15);
  dir.position.set(18, 34, 12);
  dir.castShadow = true;
  dir.shadow.mapSize.set(2048, 2048);
  const d = 40;
  dir.shadow.camera.left = -d;
  dir.shadow.camera.right = d;
  dir.shadow.camera.top = d;
  dir.shadow.camera.bottom = -d;
  dir.shadow.camera.near = 1;
  dir.shadow.camera.far = 120;
  dir.shadow.bias = -0.0004;
  scene.add(dir);
  // soft fill from opposite side
  const fill = new THREE.DirectionalLight(0xdfe8ff, 0.35);
  fill.position.set(-16, 20, -14);
  scene.add(fill);
}
