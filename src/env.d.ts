/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Google Tag Manager container ID; inlined at build time. */
  readonly VITE_GOOGLE_TAG_MANAGER_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
