import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Relative base ("./") works on GitHub Pages for ANY repository name
// (project pages like /my-repo/ and user pages like user.github.io) because
// this is a single-page site with no client-side routing.
// To force an absolute base, build with: VITE_BASE=/my-repo/ npm run build
export default defineConfig({
  base: process.env.VITE_BASE ?? "./",
  plugins: [react(), tailwindcss()],
});
