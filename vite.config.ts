import { defineConfig } from "vite";

export default defineConfig({
  preview: { port: 3000, strictPort: true },
  build: { chunkSizeWarningLimit: 700, target: ["es2020", "safari14"] },
});
