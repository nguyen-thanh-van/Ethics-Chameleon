import { HALF } from "../../config.js";

// Boundary: floor border already made; add a low fence at the boundary
export function buildBoundary({ box, cyl, signOnWall }) {
  // low boundary rail along z = -18 line (edge of the band)
  for (let i = -3; i <= 3; i++) {
    const post = cyl(0.08, 0.08, 1.2, 0xb0b0b0, i * 3.2, 0.6, -HALF + 9, { metalness: 0.5 });
  }
  const rail = box(20.4, 0.12, 0.12, 0xc0392b, 0, 1.05, -HALF + 9);
  signOnWall("GRENZE", "#6b7d55", "#ffffff", 0, 6.5, -HALF + 0.26, 3.2, 0.9);
}
