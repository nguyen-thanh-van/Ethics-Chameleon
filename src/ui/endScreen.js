import { GAME_SECONDS } from "../config.js";
import { $, fmtTime } from "./dom.js";

function column(title, mark, figures) {
  return "<div><h4>" + title + " (" + figures.length + ")</h4><ul>" +
    (figures.map((f) => "<li>" + mark + " " + f.data.name + "</li>").join("") || "<li>—</li>") +
    "</ul></div>";
}

export function fillEndScreen(won, state, concepts) {
  $("end-title").textContent = won ? "Alle gefunden! 🎉" : "Zeit abgelaufen";
  $("end-title").className = won ? "win" : "lose";

  const used = GAME_SECONDS - Math.max(0, Math.ceil(state.timeLeft));
  $("end-summary").innerHTML =
    "<p><strong>" + state.found + " von " + concepts.length +
    "</strong> Konzepten gefunden · Zeit gebraucht: <strong>" + fmtTime(used) + "</strong></p>" +
    '<div class="end-cols">' +
    column("Gefunden", "✓", state.figures.filter((f) => f.caught)) +
    column("Verpasst", "✗", state.figures.filter((f) => !f.caught)) +
    "</div>";

  $("end-learn").innerHTML =
    "<h3>Lernübersicht — alle " + concepts.length + " Konzepte</h3>" +
    concepts.map((c) =>
      '<div class="learn-item"><h4>' + c.name + "</h4>" +
      "<p>" + c.definition + "</p>" +
      '<p class="learn-why"><em>Warum hier?</em> ' + c.why + "</p></div>"
    ).join("");
}
