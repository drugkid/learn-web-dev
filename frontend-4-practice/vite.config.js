import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import apiMiddleware from "./server/server.js";

export default defineConfig({
  plugins: [react(), apiMiddleware()],
  server: {
    host: '127.0.0.1', // Явно указываем IPv4
    port: 3000,
    strictPort: true, // Если порт 3000 занят, Vite выдаст ошибку, а не будет искать другой
  },
});
