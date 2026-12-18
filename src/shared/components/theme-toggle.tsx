import { useEffect } from "react"
import { Button } from "@gmana/ui/components/button"
import { useResolvedTheme } from "@gmana/ui/hooks/use-resolved-theme"
import { cn } from "cn"
import { MoonIcon, SunIcon } from "lucide-react"

import { parseTheme, setTheme, THEME_STORAGE_KEY } from "./theme"

/** Switches between light and dark with one click; the icons swap with CSS, so the server and browser renders match. */
export function ThemeToggle({ className }: { className?: string }) {
  const resolvedTheme = useResolvedTheme()

  // Another tab changed the theme.
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) document.documentElement.dataset.theme = parseTheme(event.newValue)
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn("rounded-full text-secondary-foreground hover:bg-secondary", className)}
    >
      <SunIcon className="size-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
      <MoonIcon className="absolute size-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}
