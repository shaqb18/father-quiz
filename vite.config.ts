import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the build works on any host path — including GitHub Pages
  // project sites served from https://<user>.github.io/<repo>/ (a subpath).
  base: "./",
  plugins: [react()],
});
