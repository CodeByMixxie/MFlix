import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const live = { target: "https://m-flix-two.vercel.app", changeOrigin: true };

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { proxy: { "/api": live, "/img": live } },
});