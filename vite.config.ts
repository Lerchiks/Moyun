import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base: "./" — сборку можно открыть с любого пути или хостинга
export default defineConfig({ plugins: [react()], base: "./" });
