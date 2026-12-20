import { GAME_SECONDS } from "../config.js";
import { createFigures } from "../entities/figures.js";
import { createPlayer } from "../entities/player.js";
import { createTaunt } from "./taunt.js";

// Game rules and the mode state machine:
// menu -> playing <-> card -> win | lose
export function createGame({ engine, world, input, ui, sfx, concepts }) {
  const { scene, camera } = engine;
  const figures = createFigures({ scene, camera, concepts, refreshShadows: engine.refreshShadows });
  const player = createPlayer({ camera, keys: input.keys, colliders: world.colliders });
  const taunt = createTaunt({ scene, sfx, figures });

  const state = {
    mode: "menu",
    timeLeft: GAME_SECONDS,
    found: 0,
    get figures() { return figures.list; },
    get activeTauntId() { return taunt.activeId; },
  };

  // Fresh round, without starting the clock.
  function prepare() {
    taunt.reset();
    state.timeLeft = GAME_SECONDS;
    state.found = 0;
    player.reset();
    figures.reset();
    ui.updateHUD(state);
    ui.updateTimer(state);
  }

  function start() {
    sfx.unlock();
    prepare();
    state.mode = "playing";
    ui.enterPlaying(state);
    input.lockPointer();
  }

  function restart() {
    prepare();
    ui.showStart();
    state.mode = "menu";
  }

  function tick(dt) {
    if (state.mode !== "playing") return;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      end(false);
      return;
    }
    ui.updateTimer(state);
    player.update(dt);
    taunt.update(GAME_SECONDS - state.timeLeft, dt);
    figures.update();
  }

  function attemptCatch() {
    const fig = figures.aimedAt();
    if (fig) catchFigure(fig);
    else sfx.miss();
  }

  function catchFigure(fig) {
    figures.markCaught(fig);
    state.found++;
    sfx.caught();
    taunt.cancelFor(fig.data.id);
    state.mode = "card";
    input.unlockPointer();
    ui.showCard(fig.data, state);
    ui.updateHUD(state);
  }

  function resumeFromCard() {
    if (state.found >= concepts.length) { end(true); return; }
    state.mode = "playing";
    input.lockPointer();
    ui.hideCard();
  }

  function end(won) {
    state.mode = won ? "win" : "lose";
    input.unlockPointer();
    ui.showEnd(won, state);
  }

  return { state, prepare, start, restart, tick, attemptCatch, catchFigure, resumeFromCard };
}
