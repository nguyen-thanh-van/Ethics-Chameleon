import { GAME_SECONDS } from "../config.js";
import { $, fmtTime, show } from "./dom.js";
import { createHintPanel } from "./hintPanel.js";
import { fillCard } from "./conceptCard.js";
import { fillEndScreen } from "./endScreen.js";

// Decides which screen is visible; the modules next to this one fill them.
// The markup lives in index.html.
export function createUI({ concepts, onStart, onContinue, onReplay }) {
  const hints = createHintPanel(concepts);

  document.querySelectorAll("[data-concept-count]").forEach((el) => { el.textContent = concepts.length; });
  document.querySelectorAll("[data-game-seconds]").forEach((el) => { el.textContent = GAME_SECONDS; });

  $("start-btn").addEventListener("click", onStart);
  $("card-continue").addEventListener("click", onContinue);
  $("replay-btn").addEventListener("click", onReplay);
  $("hint-toggle").addEventListener("click", hints.toggle);

  function setCrosshair(visible) {
    show("crosshair", visible);
    show("cross-dot", visible);
  }

  function showOnly({ start = false, hud = false, end = false }) {
    show("start-screen", start, "flex");
    show("hud", hud);
    show("end-screen", end, "flex");
    show("card-overlay", false);
    setCrosshair(hud);
  }

  function updateHUD(state) {
    $("counter").textContent = "Gefunden: " + state.found + "/" + concepts.length;
    hints.refresh(state);
  }

  function updateTimer(state) {
    $("timer").textContent = fmtTime(state.timeLeft);
    $("timer").classList.toggle("danger", state.timeLeft <= 60);
  }

  return {
    updateHUD,
    updateTimer,
    toggleHints: hints.toggle,

    showStart() {
      showOnly({ start: true });
      hints.close();
    },

    enterPlaying(state) {
      showOnly({ hud: true });
      hints.build();
      updateHUD(state);
      updateTimer(state);
    },

    showCard(concept, state) {
      fillCard(concept, state.found, concepts.length);
      show("card-overlay", true, "flex");
      setCrosshair(false);
    },

    hideCard() {
      show("card-overlay", false);
      setCrosshair(true);
    },

    showEnd(won, state) {
      fillEndScreen(won, state, concepts);
      showOnly({ end: true });
    },

    // No pointer lock available: tell the player to drag to look around.
    setFallbackMode() {
      $("look-hint").innerHTML = "Maus <strong>gedrückt halten &amp; ziehen</strong> zum Umsehen";
    },
  };
}
