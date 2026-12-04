import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** The book is the dev app. The library itself is the source in `src/`, with no build step. */
export default defineConfig({
  root: resolve(import.meta.dirname, "book"),
  resolve: {
    alias: [
      {
        find: "@vendlinc/vdc/styles.css",
        replacement: resolve(import.meta.dirname, "src/styles/index.css"),
      },
      { find: "@vendlinc/vdc", replacement: resolve(import.meta.dirname, "src/index.ts") },
    ],
  },
  plugins: [react(), tailwindcss()],
  server: { port: 5184, strictPort: true, host: "127.0.0.1" },
  build: { outDir: resolve(import.meta.dirname, "dist/book"), emptyOutDir: true },
});
