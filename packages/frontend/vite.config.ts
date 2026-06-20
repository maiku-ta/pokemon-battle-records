import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // フロントから /api/* を叩くと backend(3000番)に転送する
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});
