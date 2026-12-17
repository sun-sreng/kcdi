import { bindings, type CloudflareConfig } from "cf/config"

export default {
  worker: {
    name: "kcdi",
    compatibilityDate: "2026-12-08",
    observability: {
      enabled: true,
    },
    entrypoint: "@tanstack/react-start/server-entry",
    env: {
      DB: bindings.d1({
        id: "3cc9acee-f893-451f-a141-e6982af95825",
        name: "kcdi",
      }),
    },
  },
} satisfies CloudflareConfig
