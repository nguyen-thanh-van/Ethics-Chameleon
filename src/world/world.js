import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mat } from "./materials.js";
import { carpetTexture, signTexture } from "./textures.js";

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
    const min = Math.min(w, h, d);
    const geometry = min < 0.1
      ? new THREE.BoxGeometry(w, h, d)
      : new RoundedBoxGeometry(w, h, d, 2, Math.min(0.05, min / 4)); // soft edges catch the light
    return add(geometry, color, x, y, z, opts);
  }
  function cyl(rt, rb, h, color, x, y, z, opts, seg) {
    return add(new THREE.CylinderGeometry(rt, rb, h, seg || 32), color, x, y, z, opts);
  }

  // Flat carpets that tie the props of a zone together.
  function carpet(shapeOf, color, x, z) {
    const layer = (inset, c, y) => {
      const m = new THREE.Mesh(
        new THREE.ShapeGeometry(shapeOf(inset), 24),
        new THREE.MeshStandardMaterial({ color: c, map: carpetTexture(), roughness: 1, envMapIntensity: 0.4 })
      );
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, y, z);
      m.receiveShadow = true;
      scene.add(m);
    };
    layer(0, new THREE.Color(color).lerp(new THREE.Color(0xffffff), 0.45), 0.02);
    layer(0.16, color, 0.03);
  }
  function rug(x, z, w, d, color) {
    carpet((inset) => {
      const a = w / 2 - inset, b = d / 2 - inset, r = 0.5;
      return new THREE.Shape()
        .moveTo(-a + r, -b).lineTo(a - r, -b).quadraticCurveTo(a, -b, a, -b + r)
        .lineTo(a, b - r).quadraticCurveTo(a, b, a - r, b)
        .lineTo(-a + r, b).quadraticCurveTo(-a, b, -a, b - r)
        .lineTo(-a, -b + r).quadraticCurveTo(-a, -b, -a + r, -b);
    }, color, x, z);
  }
  function roundRug(x, z, radius, color) {
    carpet((inset) => new THREE.Shape().absarc(0, 0, radius - inset, 0, Math.PI * 2), color, x, z);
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

  return { scene, colliders, box, cyl, rug, roundRug, signOnWall, addCollider, addColliderBox };
}
