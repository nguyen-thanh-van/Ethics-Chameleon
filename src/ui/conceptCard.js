import { $ } from "./dom.js";

export function fillCard(concept, found, total) {
  $("card-name").textContent = concept.name;
  $("card-zone").textContent = concept.zone;
  $("card-def").textContent = concept.definition;
  $("card-why").textContent = concept.why;
  $("card-progress").textContent = "Gefunden: " + found + "/" + total;
  $("card").style.setProperty("--accent", "#" + concept.color.toString(16).padStart(6, "0"));
}
