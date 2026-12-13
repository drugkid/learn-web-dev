// vite.config.js
import { defineConfig } from "vite";

export default defineConfig({
  server: {
    host: '127.0.0.1', // Явно указываем IPv4
    port: 3000,
    strictPort: true, // Если порт 3000 занят, Vite выдаст ошибку, а не будет искать другой
  },
  root: ".",
  build: {
    outDir: "dist",
    assetsDir: "assets",
  },
});
