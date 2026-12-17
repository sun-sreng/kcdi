import type { CloudflareConfig } from "cf/config"

export default {
  worker: {
    name: "kcdi",
    compatibilityDate: "2026-12-08",
    observability: {
      enabled: true,
    },
    entrypoint: "@tanstack/react-start/server-entry",
  },
} satisfies CloudflareConfig
