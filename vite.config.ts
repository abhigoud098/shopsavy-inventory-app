import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  envPrefix: ["VITE_", "BAS_", "NEXT_PUBLIC_"],
  resolve: {
    alias: {
      "@/lib/store": path.resolve(__dirname, "./src/stores/retailStore.ts"),
      "@/components": path.resolve(__dirname, "./src/components"),
      "@/frontend": path.resolve(__dirname, "./src"),
      "@": path.resolve(__dirname, "./"),
      "next/navigation": path.resolve(__dirname, "./src/shims/next-navigation.ts"),
      "next/link": path.resolve(__dirname, "./src/shims/next-link.tsx"),
    },
  },
});
