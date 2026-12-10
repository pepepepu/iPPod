import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    strictPort: true,
  },
  ssr: {
    // Usado só na pré-renderização da /rapido (scripts/prerender.mjs).
    noExternal: ["styled-components"],
  },
});
