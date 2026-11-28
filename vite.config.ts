import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Base is set at build time for GitHub Pages, e.g. --base=/connecting/
// Local dev and generic static hosting use "/".
export default defineConfig({
  plugins: [react()],
});
