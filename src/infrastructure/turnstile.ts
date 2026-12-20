/** The always-passing test key. `bun run dev` uses it, so local work needs no real widget. */
const TEST_SITE_KEY = "1x00000000000000000000AA"

/** The widget's public key. Production builds read it from VITE_TURNSTILE_SITE_KEY. */
export const turnstileSiteKey = import.meta.env.DEV ? TEST_SITE_KEY : import.meta.env.VITE_TURNSTILE_SITE_KEY

const SCRIPT_URL = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"

interface TurnstileRenderOptions {
  sitekey: string
  action: string
  theme: "light" | "dark" | "auto"
  size: "normal" | "flexible" | "compact"
  callback: (token: string) => void
  "expired-callback": () => void
  "error-callback": () => void
}

/** The parts of the browser API this site uses. */
export interface TurnstileApi {
  render(container: HTMLElement, options: TurnstileRenderOptions): string | null | undefined
  reset(widgetId: string): void
  remove(widgetId: string): void
}

declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

let loading: Promise<TurnstileApi> | undefined

/** Loads Cloudflare's script once, on first use. Browser only. A failed load can be retried. */
export function loadTurnstile(): Promise<TurnstileApi> {
  loading ??= new Promise<TurnstileApi>((resolve, reject) => {
    const script = document.createElement("script")
    const fail = () => {
      loading = undefined
      script.remove()
      reject(new Error("Couldn't load Turnstile"))
    }
    script.src = SCRIPT_URL
    script.async = true
    script.onload = () => (window.turnstile ? resolve(window.turnstile) : fail())
    script.onerror = fail
    document.head.appendChild(script)
  })
  return loading
}
