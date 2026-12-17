/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GOOGLE_TAG_MANAGER_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
