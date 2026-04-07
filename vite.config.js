import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Kita suruh Vite buat nyamarin alamat API-nya
      "/v4": {
        target: "https://api.football-data.org",
        changeOrigin: true,
      },
    },
  },
});
