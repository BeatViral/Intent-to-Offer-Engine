import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const defaultGithubPagesBase = "/Intent-to-Offer-Engine/";
const base = process.env.VERCEL
  ? "/"
  : (process.env.VITE_BASE_PATH ?? defaultGithubPagesBase);

export default defineConfig({
  base,
  plugins: [react()]
});
