import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
// Derlenen site deponun köküne yazılır (GitHub Pages oradan yayınlar). assets/ klasörü CV, sertifika ve proje görselleri için ayrılmıştır.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  build: { outDir: "../dist", emptyOutDir: true, assetsDir: "static" },
})
