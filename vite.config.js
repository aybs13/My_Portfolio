import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Pustaka besar dipisah agar halaman awal termuat lebih cepat
        manualChunks: {
          react: ["react", "react-dom", "react-router-dom"],
          bootstrap: ["react-bootstrap"],
        },
      },
    },
  },
});
