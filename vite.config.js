import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/",
  plugins: [tailwindcss()],

  server: {
    proxy: {
      "/api": {
        target: "https://localhost:7296",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});