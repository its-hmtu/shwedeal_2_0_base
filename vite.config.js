import { defineConfig, loadEnv } from "vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  return {
    server: {
      port: parseInt(env.VITE_PORT) || 3000,
    },
    plugins: [
      react(),
      babel({ presets: [reactCompilerPreset()] }),
      tailwindcss(),
    ],
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
        "@layouts": fileURLToPath(new URL("./src/layouts", import.meta.url)),
        "@core": fileURLToPath(new URL("./src/core", import.meta.url)),
        "@config": fileURLToPath(new URL("./src/core/config", import.meta.url)),
        "@api": fileURLToPath(new URL("./src/core/api", import.meta.url)),
        "@app": fileURLToPath(new URL("./src/app", import.meta.url)),
        "@assets": fileURLToPath(new URL("./src/assets", import.meta.url)),
        "@shared": fileURLToPath(new URL("./src/shared", import.meta.url)),
        "@hooks": fileURLToPath(new URL("./src/shared/hooks", import.meta.url)),
        "@utils": fileURLToPath(new URL("./src/shared/utils", import.meta.url)),
        "@styles": fileURLToPath(new URL("./src/shared/styles", import.meta.url)),
        "@shared_components": fileURLToPath(new URL("./src/shared/components", import.meta.url)),
        "@features": fileURLToPath(new URL("./src/features", import.meta.url)),
      },
    },
  };
});
