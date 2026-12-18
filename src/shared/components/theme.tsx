import { ScriptOnce } from "@tanstack/react-router"

export type Theme = "light" | "dark" | "system"

// Same key and values next-themes used, so visitors keep their saved choice.
export const THEME_STORAGE_KEY = "theme"

// @gmana/ui themes from data-theme on <html>; "system" follows the device in CSS alone.
// This runs before the first paint, so a saved dark choice never flashes light.
const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`

export function parseTheme(value: string | null): Theme {
  return value === "light" || value === "dark" ? value : "system"
}

/** Saves the choice and applies it; `useResolvedTheme` from @gmana/ui picks up the change. */
export function setTheme(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem(THEME_STORAGE_KEY)
    else localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts for this page only.
  }
  document.documentElement.dataset.theme = theme
}

/** Applies the saved theme before hydration. Render once, inside <body>. */
export function ThemeScript() {
  return <ScriptOnce children={themeScript} />
}
