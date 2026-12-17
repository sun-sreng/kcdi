import pluginRouter from "@tanstack/eslint-plugin-router"
import js from "@eslint/js"
import reactHooks from "eslint-plugin-react-hooks"
import { defineConfig, globalIgnores } from "eslint/config"
import globals from "globals"
import tseslint from "typescript-eslint"

export default defineConfig([
  globalIgnores([
    "dist/",
    ".tanstack/",
    ".wrangler/",
    ".cloudflare/",
    "src/routeTree.gen.ts",
  ]),
  js.configs.recommended,
  tseslint.configs.recommended,
  pluginRouter.configs["flat/recommended"],
  {
    languageOptions: {
      globals: { ...globals.browser, ...globals.node },
    },
    plugins: { "react-hooks": reactHooks },
    // Same strictness as the previous `next lint` setup (eslint-config-next).
    rules: {
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
      "@typescript-eslint/no-unused-vars": "warn",
    },
  },
])
