import * as THREE from "three";

// Renderer, scene, camera and the frame loop. Knows nothing about the game.
export function createEngine(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xeef1f5);
  scene.fog = new THREE.Fog(0xeef1f5, 45, 90);

  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 300);
  camera.rotation.order = "YXZ";

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const render = () => renderer.render(scene, camera);

  function startLoop(onTick, onRendered) {
    const clock = new THREE.Clock();
    (function loop() {
      requestAnimationFrame(loop);
      renderer.info.reset();
      onTick(Math.min(clock.getDelta(), 0.1));
      render();
      onRendered();
    })();
  }

  return { renderer, scene, camera, render, startLoop };
}
