import * as THREE from "three";
import { MOUSE_SENSITIVITY } from "../config.js";

// Keyboard state and mouse look. Uses Pointer Lock where available (normal
// browsers, also on file://) and falls back to hold-and-drag where it is not
// (e.g. sandboxed preview iframes).
export function createInput({ canvas, camera, isPlaying, onCatch, onToggleHints }) {
  const keys = {};
  const euler = new THREE.Euler(0, 0, 0, "YXZ");
  const pointerLockSupported = typeof canvas.requestPointerLock === "function";
  let isLocked = false;
  let dragging = false;

  function lockPointer() {
    if (pointerLockSupported) canvas.requestPointerLock();
  }
  function unlockPointer() {
    if (document.exitPointerLock) document.exitPointerLock();
  }

  document.addEventListener("keydown", (e) => {
    keys[e.code] = true;
    if (e.code === "Tab") { e.preventDefault(); onToggleHints(); }
  });
  document.addEventListener("keyup", (e) => { keys[e.code] = false; });

  document.addEventListener("mousemove", (e) => {
    if (!isPlaying()) return;
    if (!isLocked && !dragging) return;
    euler.setFromQuaternion(camera.quaternion);
    euler.y -= e.movementX * MOUSE_SENSITIVITY;
    euler.x -= e.movementY * MOUSE_SENSITIVITY;
    const lim = Math.PI / 2 - 0.05;
    euler.x = Math.max(-lim, Math.min(lim, euler.x));
    camera.quaternion.setFromEuler(euler);
  });

  document.addEventListener("pointerlockchange", () => {
    isLocked = document.pointerLockElement === canvas;
  });
  canvas.addEventListener("mousedown", (e) => {
    if (isPlaying() && !isLocked && !pointerLockSupported && e.button === 0) dragging = true;
  });
  window.addEventListener("mouseup", () => { dragging = false; });
  canvas.addEventListener("click", () => {
    if (!isPlaying()) return;
    if (pointerLockSupported && !isLocked) { lockPointer(); return; }
    onCatch(); // locked, or fallback mode
  });

  return { keys, pointerLockSupported, lockPointer, unlockPointer };
}
