import { $ } from "./dom.js";

// Slide-in list with one riddle per concept.
export function createHintPanel(concepts) {
  function build() {
    $("hint-list").innerHTML = concepts.map((c) =>
      '<li data-id="' + c.id + '"><span class="hint-check">○</span>' +
      '<div class="hint-body"><span class="hint-name">' + c.name + "</span>" +
      '<span class="hint-riddle">' + c.riddle + "</span></div></li>"
    ).join("");
  }

  function refresh(state) {
    const caught = new Set(state.figures.filter((f) => f.caught).map((f) => f.data.id));
    document.querySelectorAll("#hint-list li").forEach((li) => {
      const found = caught.has(li.dataset.id);
      li.classList.toggle("found", found);
      li.querySelector(".hint-check").textContent = found ? "✓" : "○";
      if (found) li.querySelector(".hint-riddle").textContent = "Gefunden!";
    });
  }

  return {
    build,
    refresh,
    toggle: () => { $("hint-panel").classList.toggle("open"); },
    close: () => { $("hint-panel").classList.remove("open"); },
  };
}
