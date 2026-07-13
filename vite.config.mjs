import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const defaultGithubPagesBase = "/Intent-to-Offer-Engine/";
const base = process.env.VERCEL
  ? "/"
  : (process.env.VITE_BASE_PATH ?? defaultGithubPagesBase);

export default defineConfig({
  base,
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        entryFileNames: "assets/index.js",
        chunkFileNames: "assets/[name].js",
        assetFileNames: (assetInfo) =>
          assetInfo.name?.endsWith(".css")
            ? "assets/index.css"
            : "assets/[name][extname]"
      }
    }
  }
});
