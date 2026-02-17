import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
<<<<<<< HEAD
=======
  optimizeDeps: {
    include: ["react-is"],
  },
  server: {
    // Прокси для API-запросов в dev-режиме.
    // Все запросы /api/* пойдут на Go-бэкенд.
    proxy: {
      "/api": {
        target: "http://localhost:8080",
        changeOrigin: true,
      },
    },
  },
>>>>>>> aeaf778 (Fix dashboard: story mode, drilldown, docker build)
});
