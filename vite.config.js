import { rename } from "node:fs/promises";
import { join } from "node:path";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

const OUTPUT_NAME = "Ethik-Chamaeleon.html";

// Players open the game by double-clicking one file, without a server. Browsers
// block external ES modules on file://, so the build inlines everything.
export default defineConfig({
  // Keep the MIT notice of three.js in the shipped file.
  build: { rolldownOptions: { output: { comments: { legal: true } } } },
  plugins: [
    viteSingleFile(),
    {
      name: "rename-output",
      apply: "build",
      writeBundle: ({ dir }) => rename(join(dir, "index.html"), join(dir, OUTPUT_NAME)),
    },
  ],
});
