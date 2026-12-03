import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const variaveis = loadEnv(mode, ".", "");
  const destinoApi = variaveis["VITE_API_DESTINO"] || "http://localhost:8080";

  return {
    plugins: [react()],
    resolve: {
      alias: { "@": path.resolve(__dirname, "./src") },
    },
    server: {
      proxy: {
        "/api": {
          target: destinoApi,
          changeOrigin: true,
          rewrite: (caminho: string) => caminho.replace(/^\/api/, ""),
        },
      },
    },
  };
});
