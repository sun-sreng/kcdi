import { tanstackStart } from "@tanstack/react-start/plugin/vite"
import tailwindcss from "@tailwindcss/vite"
import viteReact from "@vitejs/plugin-react"
import { nitro } from "nitro/vite"
import { defineConfig } from "vite"

// Vercel sets the project's production domain at build time as well as at
// runtime, so it is inlined into both the server and the client bundles.
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
const baseUrl = productionHost
  ? `https://${productionHost}`
  : "http://localhost:3000"

export default defineConfig({
  server: {
    port: 3000,
  },
  resolve: {
    tsconfigPaths: true,
  },
  // NEXT_PUBLIC_ stays exposed so the env vars already set on Vercel
  // (NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID) keep working without renaming.
  envPrefix: ["VITE_", "NEXT_PUBLIC_"],
  define: {
    __BASE_URL__: JSON.stringify(baseUrl),
  },
  plugins: [
    tailwindcss(),
    tanstackStart(),
    // Nitro picks the deployment preset from the environment (Vercel on Vercel,
    // Node locally, which `bun run start` serves from .output/).
    nitro(),
    // React's plugin must come after Start's plugin.
    viteReact(),
  ],
})
