import { createContext, useCallback, useContext, useEffect, useMemo, useState, type PropsWithChildren } from "react"
import { ScriptOnce } from "@tanstack/react-router"

export type Theme = "light" | "dark" | "system"
export type ResolvedTheme = "light" | "dark"

interface ThemeContextValue {
  /** The saved choice: light, dark, or follow the system. */
  theme: Theme
  /** What is on screen now. */
  resolvedTheme: ResolvedTheme
  setTheme: (theme: Theme) => void
}

// Same key and values next-themes used, so visitors keep their saved choice.
const STORAGE_KEY = "theme"
const DARK_QUERY = "(prefers-color-scheme: dark)"

// Runs before the page paints (and before hydration), so a dark page never flashes light.
const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");var d=t==="dark"||(t!=="light"&&matchMedia("${DARK_QUERY}").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light"}catch(e){}})()`

const ThemeContext = createContext<ThemeContextValue | null>(null)

function parseTheme(value: string | null): Theme {
  return value === "light" || value === "dark" ? value : "system"
}

function readStoredTheme(): Theme {
  try {
    return parseTheme(localStorage.getItem(STORAGE_KEY))
  } catch {
    return "system"
  }
}

function applyTheme(theme: ResolvedTheme) {
  const root = document.documentElement
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
}

/**
 * Light/dark theme for the whole site, toggled with the `dark` class on <html>.
 *
 * The theme is only known in the browser (it comes from localStorage and the
 * system setting), so don't render different markup from it: style with
 * `dark:` classes instead, or the server and browser renders won't match.
 */
export function ThemeProvider({ children }: PropsWithChildren) {
  const isBrowser = typeof window !== "undefined"
  const [theme, setThemeState] = useState<Theme>(() => (isBrowser ? readStoredTheme() : "system"))
  const [systemIsDark, setSystemIsDark] = useState(() => isBrowser && matchMedia(DARK_QUERY).matches)

  useEffect(() => {
    const media = matchMedia(DARK_QUERY)
    const onSystemChange = (event: MediaQueryListEvent) => setSystemIsDark(event.matches)
    // Another tab changed the theme.
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) setThemeState(parseTheme(event.newValue))
    }
    media.addEventListener("change", onSystemChange)
    window.addEventListener("storage", onStorage)
    return () => {
      media.removeEventListener("change", onSystemChange)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  const resolvedTheme: ResolvedTheme = theme === "system" ? (systemIsDark ? "dark" : "light") : theme

  useEffect(() => {
    applyTheme(resolvedTheme)
  }, [resolvedTheme])

  const setTheme = useCallback((next: Theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the choice then lasts for this page only.
    }
    setThemeState(next)
  }, [])

  const value = useMemo(() => ({ theme, resolvedTheme, setTheme }), [theme, resolvedTheme, setTheme])

  return (
    <ThemeContext.Provider value={value}>
      <ScriptOnce children={themeScript} />
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext)
  if (!context) throw new Error("useTheme must be used inside <ThemeProvider>")
  return context
}
