import * as THREE from "three";

export function buildLights(scene) {
  scene.add(new THREE.HemisphereLight(0xfffaf0, 0xc8b498, 0.55));

  // sun through the skylights
  const sun = new THREE.DirectionalLight(0xffe6c0, 2.3);
  sun.position.set(18, 34, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(4096, 4096);
  const d = 36; // just covers the room diagonal
  Object.assign(sun.shadow.camera, { left: -d, right: d, top: d, bottom: -d, near: 1, far: 80 });
  sun.shadow.bias = -0.0002;
  sun.shadow.normalBias = 0.03;
  scene.add(sun);

  // cool fill from the opposite side
  const fill = new THREE.DirectionalLight(0xcfe0ff, 0.35);
  fill.position.set(-16, 20, -14);
  scene.add(fill);
}
