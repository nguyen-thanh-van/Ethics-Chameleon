import * as THREE from "three";
import { TAUNT_INTERVAL } from "../config.js";

// Every TAUNT_INTERVAL seconds a random uncaught figure whistles and is marked
// by an expanding ring and a light beam.
export function createTaunt({ scene, sfx, figures }) {
  let last = 0;
  let activeId = null;
  let marker = null; // {ring, beam, age}

  function reset() {
    hide();
    last = 0;
  }

  function update(elapsed, dt) {
    if (elapsed - last >= TAUNT_INTERVAL) {
      last = elapsed;
      trigger();
    }
    if (!marker) return;
    marker.age += dt;
    const { ring, beam, age } = marker;
    ring.scale.setScalar(1 + age * 3);
    ring.material.opacity = Math.max(0, 0.9 - age * 0.25);
    beam.material.opacity = Math.max(0, 0.5 - age * 0.14);
    if (age > 3.5) hide();
  }

  function trigger() {
    const uncaught = figures.list.filter((f) => !f.caught);
    if (!uncaught.length) return;
    const f = uncaught[Math.floor(Math.random() * uncaught.length)];
    sfx.whistle();
    show(f.mesh.position);
    activeId = f.data.id;
  }

  function show({ x, z }) {
    hide();
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.5, 0.7, 32),
      new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: true, opacity: 0.9, side: THREE.DoubleSide })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(x, 0.1, z);
    const beam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.05, 0.05, 6, 8),
      new THREE.MeshBasicMaterial({ color: 0xffe27a, transparent: true, opacity: 0.5 })
    );
    beam.position.set(x, 3, z);
    scene.add(ring, beam);
    marker = { ring, beam, age: 0 };
  }

  function hide() {
    activeId = null;
    if (!marker) return;
    [marker.ring, marker.beam].forEach((m) => {
      scene.remove(m);
      m.geometry.dispose();
      m.material.dispose();
    });
    marker = null;
  }

  return {
    get activeId() { return activeId; },
    reset,
    update,
    cancelFor(id) { if (activeId === id) hide(); },
  };
}
