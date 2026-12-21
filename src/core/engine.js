import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

// Renderer, scene, camera and the frame loop. Knows nothing about the game.
export function createEngine(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false; // almost everything is static, see refreshShadows
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xf3eee4);
  scene.fog = new THREE.Fog(0xf3eee4, 40, 130);

  // Soft studio reflections; without them metallic materials look black.
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.1, 150);
  camera.rotation.order = "YXZ";

  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const render = () => renderer.render(scene, camera);

  // Call whenever something that casts a shadow appears, moves or disappears.
  const refreshShadows = () => { renderer.shadowMap.needsUpdate = true; };
  refreshShadows();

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

  return { renderer, scene, camera, render, refreshShadows, startLoop };
}
