import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { nodePolyfills } from "vite-plugin-node-polyfills";

export default defineConfig({
  plugins: [
    // Polyfill Node.js globals/modules needed by @solid/react's Comunica dependencies
    // (web-streams-node, stream, etc.) that are not available natively in browsers.
    nodePolyfills({
      globals: { global: true, Buffer: true, process: true },
      // crypto-browserify depends on unpatched elliptic.
      exclude: ["crypto"],
    }),
    react(),
  ],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/setupTests.ts",
  },
});
