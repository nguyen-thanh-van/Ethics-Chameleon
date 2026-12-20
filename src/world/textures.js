import * as THREE from "three";

// All textures are drawn at load time, so the game ships without image files.
function colorTexture(canvas) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function draw(w, h, paint) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  paint(c.getContext("2d"), w, h);
  return c;
}
const rand = (min, max) => min + Math.random() * (max - min);

export function signTexture(text, bg, fg, w, h, fontScale = 0.25) {
  w = w || 512;
  h = h || 256;
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = fg;
  ctx.font = "bold " + Math.floor(h * fontScale) + "px sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const lines = text.split("\n");
  lines.forEach((ln, i) => {
    ctx.fillText(ln, w / 2, h / 2 + (i - (lines.length - 1) / 2) * (h / 3.5));
  });
  return colorTexture(c);
}

// Oak planks, tileable. One tile covers about 5 x 5 m.
export function plankTexture() {
  const t = colorTexture(draw(1024, 1024, (ctx, w, h) => {
    const rows = 16, ph = h / rows;
    for (let r = 0; r < rows; r++) {
      // Two planks per row; the second one wraps around the tile edge, so the
      // repetition leaves no straight seam across the floor.
      const a = rand(0.05, 0.45) * w, b = a + rand(0.4, 0.5) * w;
      [[[a, b]], [[b, w], [0, a]]].forEach((parts) => {
        const fill = (style, y, height) => {
          ctx.fillStyle = style;
          parts.forEach(([x0, x1]) => ctx.fillRect(x0, y, x1 - x0, height));
        };
        fill(`hsl(${rand(33, 38)}, ${rand(36, 46)}%, ${rand(56, 65)}%)`, r * ph, ph);
        for (let i = 0; i < 14; i++) // grain
          fill(`rgba(120, 80, 40, ${rand(0.03, 0.1)})`, r * ph + rand(2, ph - 3), rand(1, 2.5));
      });
      ctx.fillStyle = "rgba(80, 50, 25, 0.45)";
      ctx.fillRect(a, r * ph, 2, ph);
      ctx.fillRect(b, r * ph, 2, ph);
      ctx.fillStyle = "rgba(80, 50, 25, 0.45)";
      ctx.fillRect(0, r * ph, w, 2);
    }
  }));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// Near-white weave; the material colour tints it. Shared by all carpets.
let carpet = null;
export function carpetTexture() {
  if (carpet) return carpet;
  carpet = colorTexture(draw(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#f4f4f4";
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 4)
      for (let x = 0; x < w; x += 4) {
        ctx.fillStyle = `rgba(0, 0, 0, ${rand(0, 0.16)})`;
        ctx.fillRect(x, y, 4, 4);
      }
  }));
  carpet.wrapS = carpet.wrapT = THREE.RepeatWrapping;
  return carpet;
}

// Vertical gradient that darkens a wall towards floor and ceiling.
export function wallTexture() {
  return colorTexture(draw(8, 512, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#c9c5bd");
    g.addColorStop(0.18, "#f6f4f0");
    g.addColorStop(0.75, "#ffffff");
    g.addColorStop(1, "#d8d2c8");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }));
}

export function skyTexture() {
  return colorTexture(draw(256, 384, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#6fb4e8");
    g.addColorStop(1, "#e6f4fb");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const x = rand(0, w), y = rand(0.15, 0.8) * h;
      for (let k = 0; k < 7; k++) {
        ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
        ctx.beginPath();
        ctx.ellipse(x + rand(-45, 45), y + rand(-9, 9), rand(18, 38), rand(9, 17), 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }));
}

export function globeTexture() {
  return colorTexture(draw(512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#2f86c1";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.18)";
    for (let x = 0; x < w; x += w / 12) ctx.strokeRect(x, -1, w / 12, h + 2);
    for (let y = 0; y < h; y += h / 6) ctx.strokeRect(-1, y, w + 2, h / 6);
    [[90, 80], [130, 165], [265, 75], [285, 145], [380, 75], [430, 175]].forEach(([x, y]) => {
      for (let k = 0; k < 12; k++) {
        ctx.fillStyle = k % 3 ? "#4fa65a" : "#7cba5f";
        ctx.beginPath();
        ctx.ellipse(x + rand(-32, 32), y + rand(-22, 22), rand(8, 24), rand(7, 18), rand(0, 3), 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.fillStyle = "#f4f8fa";
    ctx.fillRect(0, 0, w, 14);
    ctx.fillRect(0, h - 18, w, 18);
  }));
}

export function targetTexture() {
  return colorTexture(draw(512, 512, (ctx, w) => {
    ["#f5f1e6", "#c0392b", "#f5f1e6", "#c0392b", "#f5f1e6", "#c0392b"].forEach((color, i) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(w / 2, w / 2, (w / 2) * (1 - i / 6), 0, Math.PI * 2);
      ctx.fill();
    });
  }));
}
