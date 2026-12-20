import * as THREE from "three";

// Reusable bipedal blobby character.
export function createFigure(color, opts = {}) {
  const g = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color: color,
    roughness: opts.metallic ? 0.25 : 0.85,
    metalness: opts.metallic ? 0.85 : 0.05,
    flatShading: false,
  });
  const material2 = opts.color2
    ? new THREE.MeshStandardMaterial({ color: opts.color2, roughness: 0.85 })
    : material;

  // body (capsule)
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.6, 6, 12), opts.twoTone ? material2 : material);
  body.position.y = 0.85;
  body.castShadow = true;
  g.add(body);
  // for two-tone: left half other color via a second thin capsule? Simpler: split head/legs
  // head
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.26, 16, 16), material);
  head.position.y = 1.45;
  head.castShadow = true;
  g.add(head);
  // eyes (small dark) — subtle
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x222222 });
  [-0.1, 0.1].forEach((ex) => {
    const e = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), eyeMat);
    e.position.set(ex, 1.5, 0.23);
    g.add(e);
  });
  // arms
  const armGeo = new THREE.CapsuleGeometry(0.09, 0.4, 4, 8);
  const armL = new THREE.Mesh(armGeo, material); armL.position.set(-0.36, 0.95, 0); armL.castShadow = true; g.add(armL);
  const armR = new THREE.Mesh(armGeo, material); armR.position.set(0.36, 0.95, 0); armR.castShadow = true; g.add(armR);
  // legs
  const legGeo = new THREE.CapsuleGeometry(0.11, 0.35, 4, 8);
  const legL = new THREE.Mesh(legGeo, opts.twoTone ? material2 : material); legL.position.set(-0.15, 0.3, 0); legL.castShadow = true; g.add(legL);
  const legR = new THREE.Mesh(legGeo, opts.twoTone ? material2 : material); legR.position.set(0.15, 0.3, 0); legR.castShadow = true; g.add(legR);

  g.userData.parts = { body, head, armL, armR, legL, legR };
  g.userData.materials = [material, material2];
  return g;
}

export function applyPose(g, pose) {
  const p = g.userData.parts;
  if (pose === "crouch") {
    g.scale.set(1, 0.6, 1);
  } else if (pose === "curl") {
    g.scale.set(0.85, 0.55, 0.85);
    p.armL.rotation.z = 0.8; p.armR.rotation.z = -0.8;
  } else if (pose === "lie") {
    g.rotation.x = -Math.PI / 2;
    g.position.y += 0.3;
  } else {
    // standing; small random arm raise
    p.armR.rotation.x = -0.3 - Math.random() * 0.6;
  }
}
