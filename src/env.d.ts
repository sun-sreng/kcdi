/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly NEXT_PUBLIC_GOOGLE_TAG_MANAGER_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

/** Site origin, inlined at build time by vite.config.ts. */
declare const __BASE_URL__: string
