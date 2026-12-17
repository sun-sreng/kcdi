import { defineConfig } from "vitest/config"

// Unit tests run in Node, without the app's Vite plugins (Cloudflare, TanStack Start):
// they cover pure logic. Test files sit next to the code they test, as `*.test.ts`.
export default defineConfig({
  resolve: {
    tsconfigPaths: true,
  },
  test: {
    include: ["src/**/*.test.ts"],
    environment: "node",
  },
})
