import * as THREE from "three";
import { CATCH_RANGE } from "../config.js";
import { applyPose, createFigure } from "./figure.js";

// The hidden figures of the current round: placing, aiming at and removing them.
export function createFigures({ scene, camera, concepts, refreshShadows }) {
  const raycaster = new THREE.Raycaster();
  const center = new THREE.Vector2(0, 0);
  let list = []; // {mesh, data, caught}
  let targets = []; // meshes of uncaught figures, for the raycast

  function reset() {
    list.forEach((f) => scene.remove(f.mesh));
    targets = [];
    list = concepts.map(place);
    refreshShadows();
  }

  function place(c) {
    const g = createFigure(c.color, { color2: c.color2, twoTone: c.twoTone, metallic: c.metallic });
    // slight per-play offset
    const ox = (Math.random() - 0.5) * 1.2;
    const oz = (Math.random() - 0.5) * 1.2;
    g.position.set(c.pos.x + ox, c.elevated || 0, c.pos.z + oz);
    g.rotation.y = Math.random() * Math.PI * 2;
    applyPose(g, c.pose);
    scene.add(g);
    const fig = { mesh: g, data: c, caught: false };
    g.traverse((o) => {
      if (!o.isMesh) return;
      o.userData.figure = fig;
      targets.push(o);
    });
    return fig;
  }

  // Uncaught figure under the crosshair and within reach, or null.
  function aimedAt() {
    raycaster.setFromCamera(center, camera);
    raycaster.far = CATCH_RANGE;
    const [hit] = raycaster.intersectObjects(targets, false);
    return hit ? hit.object.userData.figure : null;
  }

  function markCaught(fig) {
    fig.caught = true;
    fig.mesh.userData.vanishing = true;
    targets = targets.filter((o) => o.userData.figure !== fig);
  }

  // Shrink-and-rise animation of caught figures.
  function update() {
    list.forEach(({ mesh }) => {
      if (!mesh.userData.vanishing) return;
      refreshShadows();
      mesh.scale.multiplyScalar(0.86);
      mesh.position.y += 0.04;
      if (mesh.scale.x < 0.05) {
        mesh.visible = false;
        mesh.userData.vanishing = false;
      }
    });
  }

  return { get list() { return list; }, reset, aimedAt, markCaught, update };
}
