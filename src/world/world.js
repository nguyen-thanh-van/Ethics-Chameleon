import * as THREE from "three";
import { mat } from "./materials.js";
import { signTexture } from "./textures.js";

// Building blocks for the room and the zones: everything created here is added
// to the scene, and colliders are collected for the player to bump into.
export function createWorld(scene) {
  const colliders = []; // THREE.Box3[]

  function add(geometry, color, x, y, z, opts) {
    const m = new THREE.Mesh(geometry, mat(color, opts));
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  }
  function box(w, h, d, color, x, y, z, opts) {
    return add(new THREE.BoxGeometry(w, h, d), color, x, y, z, opts);
  }
  function cyl(rt, rb, h, color, x, y, z, opts, seg) {
    return add(new THREE.CylinderGeometry(rt, rb, h, seg || 20), color, x, y, z, opts);
  }

  // Sign flat on a wall; "\n" in the text starts a new line.
  function signOnWall(text, bg, fg, x, y, z, w, h) {
    const map = signTexture(text, bg, fg);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map, roughness: 0.9 })
    );
    m.position.set(x, y, z);
    scene.add(m);
    return m;
  }

  function addCollider(mesh) {
    mesh.updateMatrixWorld(true);
    colliders.push(new THREE.Box3().setFromObject(mesh));
  }
  // cx/cz are the centre, cy is the bottom edge.
  function addColliderBox(cx, cy, cz, w, h, d) {
    colliders.push(new THREE.Box3(
      new THREE.Vector3(cx - w / 2, cy, cz - d / 2),
      new THREE.Vector3(cx + w / 2, cy + h, cz + d / 2)
    ));
  }

  return { scene, colliders, box, cyl, signOnWall, addCollider, addColliderBox };
}
