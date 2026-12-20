// Composition root: creates every part of the game and wires them together.
import { CONCEPTS } from "./data/concepts.js";
import { createEngine } from "./core/engine.js";
import { createInput } from "./core/input.js";
import { createSfx } from "./audio/sfx.js";
import { createGame } from "./game/game.js";
import { createUI } from "./ui/index.js";
import { createWorld } from "./world/world.js";
import { buildLights } from "./world/lights.js";
import { buildRoom } from "./world/room.js";
import { buildDecor } from "./world/decor.js";
import { buildZones } from "./world/zones/index.js";
import { createDebugOverlay } from "./debug/overlay.js";
import { installTestHooks } from "./debug/testHooks.js";

const ui = createUI({
  concepts: CONCEPTS,
  onStart: () => game.start(),
  onContinue: () => game.resumeFromCard(),
  onReplay: () => { game.restart(); game.start(); },
});
ui.showStart();

const engine = createEngine(document.getElementById("game-canvas"));
const world = createWorld(engine.scene);
buildLights(engine.scene);
buildRoom(world);
buildZones(world, CONCEPTS);
buildDecor(world);

const input = createInput({
  canvas: engine.renderer.domElement,
  camera: engine.camera,
  isPlaying: () => game.state.mode === "playing",
  onCatch: () => game.attemptCatch(),
  onToggleHints: () => ui.toggleHints(),
});
if (!input.pointerLockSupported) ui.setFallbackMode();

const game = createGame({ engine, world, input, ui, sfx: createSfx(), concepts: CONCEPTS });

const debug = new URLSearchParams(location.search).has("debug")
  ? createDebugOverlay(engine.renderer)
  : null;
installTestHooks({ game, engine });

game.prepare(); // the menu shows the scene behind it
engine.startLoop((dt) => game.tick(dt), () => debug?.update());
