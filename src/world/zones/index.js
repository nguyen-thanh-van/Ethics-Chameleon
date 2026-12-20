import { buildAlignment } from "./alignment.js";
import { buildBoundary } from "./boundary.js";
import { buildCapabilities } from "./capabilities.js";
import { buildDark } from "./dark.js";
import { buildDemocracy } from "./democracy.js";
import { buildExtractivism } from "./extractivism.js";
import { buildGVV } from "./gvv.js";
import { buildMetarel } from "./metarel.js";
import { buildMetacrisis } from "./metacrisis.js";
import { buildAmbition } from "./ambition.js";
import { buildPlanetary } from "./planetary.js";
import { buildResponsible } from "./responsible.js";
import { buildTechno } from "./techno.js";

// Concept id (see data/concepts.js) -> function that builds its scenery.
const ZONES = {
  alignment: buildAlignment,
  boundary: buildBoundary,
  capabilities: buildCapabilities,
  dark: buildDark,
  democracy: buildDemocracy,
  extractivism: buildExtractivism,
  gvv: buildGVV,
  metarel: buildMetarel,
  metacrisis: buildMetacrisis,
  ambition: buildAmbition,
  planetary: buildPlanetary,
  responsible: buildResponsible,
  techno: buildTechno,
};

export function buildZones(world, concepts) {
  concepts.forEach(({ id }) => {
    if (ZONES[id]) ZONES[id](world);
    else console.warn(`No zone registered for concept "${id}" in world/zones/index.js`);
  });
}
