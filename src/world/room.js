import * as THREE from "three";
import { ROOM, HALF } from "../config.js";

export function buildRoom({ scene, addCollider }) {
  // Floor — main soft pastel
  const floorMat = new THREE.MeshStandardMaterial({ color: 0xe4ded2, roughness: 0.95 });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(ROOM, ROOM), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;
  scene.add(floor);

  // Boundary zone: different floor material band along the back edge (z<-18)
  // used for Boundary Critique split
  const bandMat = new THREE.MeshStandardMaterial({ color: 0x6b7d55, roughness: 0.95 });
  const band = new THREE.Mesh(new THREE.PlaneGeometry(ROOM, 9), bandMat);
  band.rotation.x = -Math.PI / 2;
  band.position.set(0, 0.01, -HALF + 4.5);
  band.receiveShadow = true;
  scene.add(band);

  // Walls
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xdfe6ef, roughness: 1 });
  const wallMatWarm = new THREE.MeshStandardMaterial({ color: 0xf1e3e6, roughness: 1 });
  const wallH = 12;
  const walls = [
    [0, wallH / 2, -HALF, ROOM, wallH, 0.4, wallMat], // back
    [0, wallH / 2, HALF, ROOM, wallH, 0.4, wallMatWarm], // front
    [-HALF, wallH / 2, 0, 0.4, wallH, ROOM, wallMat], // left
    [HALF, wallH / 2, 0, 0.4, wallH, ROOM, wallMatWarm], // right
  ];
  walls.forEach(([x, y, z, w, h, dp, m]) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, dp), m);
    mesh.position.set(x, y, z);
    mesh.receiveShadow = true;
    scene.add(mesh);
    addCollider(mesh);
  });

  // Ceiling
  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM, ROOM),
    new THREE.MeshStandardMaterial({ color: 0xf6f7fa, roughness: 1, side: THREE.BackSide })
  );
  ceil.rotation.x = -Math.PI / 2;
  ceil.position.y = wallH;
  scene.add(ceil);

  // A few soft ceiling light panels (emissive quads)
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      const p = new THREE.Mesh(
        new THREE.PlaneGeometry(5, 5),
        new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfff6e0, emissiveIntensity: 0.5 })
      );
      p.rotation.x = Math.PI / 2;
      p.position.set(i * 15, wallH - 0.05, j * 15);
      scene.add(p);
    }
}
