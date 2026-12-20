import * as THREE from "three";
import { PLAYER_HEIGHT } from "../config.js";

// Globals for automated tests and the browser console.
export function installTestHooks({ game, engine }) {
  const { state } = game;
  const { camera } = engine;
  const find = (id) => state.figures.find((f) => f.data.id === id);

  window.__ethik = state;
  window.ETHIK_startGame = game.start;
  window.ETHIK_resumeFromCard = game.resumeFromCard;
  window.ETHIK_restart = game.restart;

  window.advanceTime = (ms) => {
    const steps = Math.max(1, Math.round(ms / (1000 / 60)));
    for (let i = 0; i < steps; i++) game.tick(1 / 60);
    engine.render();
  };

  window.render_game_to_text = () => JSON.stringify({
    mode: state.mode,
    timeLeft: Math.round(state.timeLeft),
    found: state.found,
    total: state.figures.length,
    player: { x: +camera.position.x.toFixed(2), z: +camera.position.z.toFixed(2) },
    activeTaunt: state.activeTauntId,
    figures: state.figures.map((f) => ({
      id: f.data.id, name: f.data.name, caught: f.caught,
      x: +f.mesh.position.x.toFixed(1), z: +f.mesh.position.z.toFixed(1),
    })),
  });

  // Catch a figure without aiming at it.
  window.ETHIK_testCatchById = (id) => {
    const f = find(id);
    if (!f || f.caught) return false;
    game.catchFigure(f);
    return true;
  };

  // Stand next to a figure and look at it.
  window.ETHIK_teleportTo = (id) => {
    const f = find(id);
    if (!f) return false;
    const target = f.mesh.position.clone();
    const from = target.clone().add(new THREE.Vector3(2.5, 0, 2.5));
    camera.position.set(from.x, PLAYER_HEIGHT, from.z);
    camera.lookAt(target.x, 1.0, target.z);
    return true;
  };
}
