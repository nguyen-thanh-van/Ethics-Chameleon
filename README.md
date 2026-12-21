# Ethik-Chamäleon

First-person 3D search game (Three.js) for the course "Ethik und Verantwortung in
einer digitalen Welt". Player instructions (German) are in `Anleitung.txt`.

## Development

Requires Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev     # dev server with live reload
npm run build   # writes dist/Ethik-Chamaeleon.html
```

The build is a single file that runs offline by double-click; give players that file.
The root `index.html` only works through the dev server, because browsers block ES
modules on `file://`.

Add `?debug` to the URL for an FPS and draw-call overlay.

## Publishing

`.github/workflows/pages.yml` builds every pull request and publishes `main` to
<https://nguyen-thanh-van.github.io/Ethics-Chameleon/>. This needs to be enabled once
in the repository: Settings > Pages > Source: "GitHub Actions".

## Structure

| Path | Contents |
| --- | --- |
| `index.html` | Markup of all screens |
| `src/main.js` | Creates all parts and wires them together |
| `src/config.js` | Tunable values: time, reach, speed, room size |
| `src/data/concepts.js` | The concepts: texts, riddle, colour, position, pose |
| `src/core/` | Renderer, frame loop, keyboard and mouse input |
| `src/world/` | Room, lights, textures, decoration, building blocks (`world.js`) |
| `src/world/zones/` | Scenery, one file per concept |
| `src/entities/` | Player and hidden figures |
| `src/game/` | Rules, game modes, whistle hints |
| `src/audio/` | Synthesised sound effects |
| `src/ui/`, `src/styles/` | Screens and HUD |
| `src/debug/` | Debug overlay and globals for automated tests |
| `src/assets/` | Tab icon (`favicon.svg`), inlined into the build via `?inline` |

`game/` controls the UI and the world; `ui/` only reports clicks through the callbacks
set in `main.js`, and `world/` knows nothing about the rules.

## Adding a concept

1. Add an entry with a unique `id` to `src/data/concepts.js`.
2. Create `src/world/zones/<id>.js` that exports a build function.
3. Register it under the same `id` in `src/world/zones/index.js`.

Counters, the hint list and the end screen update themselves. `Anleitung.txt` names the
number of concepts and the time limit, so update it by hand.
