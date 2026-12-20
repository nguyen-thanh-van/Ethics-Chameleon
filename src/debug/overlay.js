// FPS and draw-call overlay, enabled with ?debug in the URL.
export function createDebugOverlay(renderer) {
  const el = document.getElementById("debug-overlay");
  el.style.display = "block";
  let frames = 0;
  let lastTime = performance.now();

  return {
    update() {
      frames++;
      const elapsed = performance.now() - lastTime;
      if (elapsed < 1000) return;
      const { calls, triangles } = renderer.info.render;
      el.textContent =
        `FPS:${((frames * 1000) / elapsed).toFixed(0)} ${(elapsed / frames).toFixed(1)}ms\n` +
        `Draw:${calls} Tri:${triangles}`;
      frames = 0;
      lastTime += elapsed;
    },
  };
}
