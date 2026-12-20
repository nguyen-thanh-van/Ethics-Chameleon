import * as THREE from "three";

export function makeCheckerTexture(cA, cB, cells) {
  const s = 256;
  const c = document.createElement("canvas");
  c.width = c.height = s;
  const ctx = c.getContext("2d");
  const step = s / cells;
  for (let y = 0; y < cells; y++)
    for (let x = 0; x < cells; x++) {
      ctx.fillStyle = (x + y) % 2 === 0 ? cA : cB;
      ctx.fillRect(x * step, y * step, step, step);
    }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function signTexture(text, bg, fg, w, h) {
  w = w || 512;
  h = h || 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = fg;
  ctx.font = "bold " + Math.floor(h / 4) + "px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lines = text.split("\n");
  lines.forEach((ln, i) => {
    ctx.fillText(ln, w / 2, h / 2 + (i - (lines.length - 1) / 2) * (h / 3.5));
  });
  return new THREE.CanvasTexture(c);
}
