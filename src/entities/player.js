import * as THREE from "three";
import { HALF, PLAYER_HEIGHT, PLAYER_RADIUS, SPEED } from "../config.js";

// First-person player: walks the camera around and stops at colliders.
export function createPlayer({ camera, keys, colliders }) {
  const velocity = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const limit = HALF - PLAYER_RADIUS - 0.5;

  function reset() {
    camera.position.set(0, PLAYER_HEIGHT, HALF - 4);
    camera.rotation.set(0, 0, 0);
  }

  function update(dt) {
    velocity.set(0, 0, 0);
    camera.getWorldDirection(forward);
    forward.y = 0;
    forward.normalize();
    right.crossVectors(forward, camera.up).normalize();
    if (keys["KeyW"] || keys["ArrowUp"]) velocity.add(forward);
    if (keys["KeyS"] || keys["ArrowDown"]) velocity.sub(forward);
    if (keys["KeyD"] || keys["ArrowRight"]) velocity.add(right);
    if (keys["KeyA"] || keys["ArrowLeft"]) velocity.sub(right);
    if (velocity.lengthSq() > 0) tryMove(velocity.normalize().multiplyScalar(SPEED * dt));
  }

  // Axes are tested separately so the player slides along obstacles.
  function tryMove(delta) {
    const pos = camera.position;
    const nx = pos.x + delta.x;
    if (Math.abs(nx) < limit && !collides(nx, pos.z)) pos.x = nx;
    const nz = pos.z + delta.z;
    if (Math.abs(nz) < limit && !collides(pos.x, nz)) pos.z = nz;
    pos.y = PLAYER_HEIGHT;
  }

  function collides(x, z) {
    return colliders.some((b) =>
      x > b.min.x - PLAYER_RADIUS && x < b.max.x + PLAYER_RADIUS &&
      z > b.min.z - PLAYER_RADIUS && z < b.max.z + PLAYER_RADIUS &&
      b.min.y < PLAYER_HEIGHT);
  }

  return { reset, update };
}
