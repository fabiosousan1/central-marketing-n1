import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
export default defineConfig({
 root: fileURLToPath(new URL("./pages", import.meta.url)),
 base: "./",
 publicDir: fileURLToPath(new URL("./public", import.meta.url)),
 plugins: [react(), tailwindcss()],
 resolve: { alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) } },
 build: { outDir: "../dist-pages", emptyOutDir: true }
});
