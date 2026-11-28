import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project Pages site: the production URL is /connecting/ on
// sandy9599.github.io, so the base is fixed here. `npm run build` always
// produces the deployable artifact; `npm run dev` serves it at /connecting/.
export default defineConfig({
  base: "/connecting/",
  plugins: [react()],
});
