import * as THREE from "three";
import { ROOM, HALF } from "../config.js";
import { createBatch } from "./batch.js";
import { mat } from "./materials.js";
import { carpetTexture, plankTexture, skyTexture, wallTexture } from "./textures.js";

const WALL_H = 12;
const OAK = 0xa87848;
const CREAM = 0xf6f1e6;

export function buildRoom(world) {
  const { scene } = world;
  const sky = new THREE.MeshBasicMaterial({ map: skyTexture(), fog: false });
  buildFloor(scene);
  buildCeiling(scene, sky);
  buildWalls(world, sky);
}

function buildFloor(scene) {
  const planks = plankTexture();
  planks.repeat.set(ROOM / 5, ROOM / 5);
  // The second floor covering along the back wall (z < -16) is the boundary
  // that the "Boundary Critique" figure sits on.
  const weave = carpetTexture().clone();
  weave.repeat.set(ROOM, 9);
  [
    [ROOM, 0, 0, { map: planks, roughness: 0.55 }],
    [9, 0.01, -HALF + 4.5, { map: weave, color: 0x7d9163, roughness: 1 }],
  ].forEach(([depth, y, z, opts]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(ROOM, depth),
      new THREE.MeshStandardMaterial({ envMapIntensity: 0.5, ...opts })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.set(0, y, z);
    m.receiveShadow = true;
    scene.add(m);
  });
}

function buildCeiling(scene, sky) {
  const ceil = new THREE.Mesh(
    new THREE.PlaneGeometry(ROOM, ROOM),
    new THREE.MeshStandardMaterial({ color: CREAM, emissive: CREAM, emissiveIntensity: 0.25, roughness: 1 })
  );
  ceil.rotation.x = Math.PI / 2;
  ceil.position.y = WALL_H;
  scene.add(ceil);

  const oak = mat(OAK);
  const white = mat(0xffffff);
  const batch = createBatch();
  const bar = (w, h, d, x, y, z, m) =>
    batch.add(new THREE.BoxGeometry(w, h, d), m, new THREE.Matrix4().makeTranslation(x, y, z));
  [-22.5, -7.5, 7.5, 22.5].forEach((p) => {
    bar(ROOM, 0.5, 0.45, 0, WALL_H - 0.25, p, oak);
    bar(0.45, 0.4, ROOM, p, WALL_H - 0.2, 0, oak);
  });

  // skylights
  for (let i = -1; i <= 1; i++)
    for (let j = -1; j <= 1; j++) {
      const x = i * 15, z = j * 15, y = WALL_H - 0.06;
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(6, 6), sky);
      pane.rotation.x = Math.PI / 2;
      pane.position.set(x, y, z);
      scene.add(pane);
      [-3, 0, 3].forEach((o) => {
        bar(6.2, 0.2, o ? 0.2 : 0.1, x, y, z + o, white);
        bar(o ? 0.2 : 0.1, 0.2, 6.2, x + o, y, z, white);
      });
    }
  batch.addTo(scene);
}

function buildWalls({ scene, addCollider }, sky) {
  const gradient = wallTexture();
  const batch = createBatch();
  const cream = mat(CREAM);
  const oak = mat(OAK);
  // [x, z, rotation that makes local +z point into the room, colour, windows]
  [
    [0, -HALF, 0, 0xd3e0dd, []],
    [0, HALF, Math.PI, 0xf2dcc6, [-15, -5, 5, 15]],
    [-HALF, 0, Math.PI / 2, 0xd3e0dd, [-10, 0, 10]],
    [HALF, 0, -Math.PI / 2, 0xf2dcc6, [-10, 0, 10]],
  ].forEach(([x, z, ry, color, windows]) => {
    const wall = new THREE.Group();
    wall.position.set(x, 0, z);
    wall.rotation.y = ry;
    scene.add(wall);
    const body = new THREE.Mesh(
      new THREE.BoxGeometry(ROOM, WALL_H, 0.4),
      new THREE.MeshStandardMaterial({ color, map: gradient, roughness: 1, envMapIntensity: 0.5 })
    );
    body.position.y = WALL_H / 2;
    body.receiveShadow = true;
    wall.add(body);
    wall.updateMatrixWorld(true);
    addCollider(body);
    const part = (w, h, d, px, py, pz, m) =>
      batch.add(new THREE.BoxGeometry(w, h, d), m, new THREE.Matrix4().makeTranslation(px, py, pz).premultiply(wall.matrixWorld));

    // wainscot, rails and baseboard; the wall surface is at local z = 0.2
    part(ROOM, 1.2, 0.05, 0, 0.6, 0.22, cream);
    for (let i = -12; i <= 12; i++) part(0.12, 1.1, 0.04, i * 2, 0.6, 0.26, cream);
    part(ROOM, 0.1, 0.12, 0, 1.22, 0.25, oak);
    part(ROOM, 0.22, 0.1, 0, 0.11, 0.26, oak);
    part(ROOM, 0.3, 0.2, 0, WALL_H - 0.15, 0.28, cream);

    windows.forEach((wx) => {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 4.4), sky);
      pane.position.set(wx, 7.8, 0.21);
      wall.add(pane);
      [-1.75, 0, 1.75].forEach((o) => part(o ? 0.2 : 0.09, 4.6, 0.12, wx + o, 7.8, 0.25, cream));
      [-2.25, 0.7, 2.25].forEach((o) => part(3.6, o === 0.7 ? 0.09 : 0.2, 0.12, wx, 7.8 + o, 0.25, cream));
      part(4, 0.12, 0.35, wx, 5.45, 0.32, oak); // sill
    });
  });
  batch.addTo(scene);
}
