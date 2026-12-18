import { useEffect, useState } from "react"
import { GitHubIcon } from "@gmana/ui/components/brand-icons"
import { buttonVariants } from "@gmana/ui/components/button"
import { Skeleton } from "@gmana/ui/components/skeleton"

import { GITHUB_REPO } from "@/shared/site-config"

export function GitHubLink() {
  return (
    <a href={`https://github.com/${GITHUB_REPO}`} target="_blank" rel="noreferrer" className={buttonVariants({ size: "sm", variant: "ghost", className: "h-8 shadow-none" })}>
      <GitHubIcon />
      <StarsCount />
    </a>
  )
}

/** Star count as shown next to the icon: "950", "1.2k". */
export function formatStarCount(stars: number) {
  return stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : stars.toLocaleString()
}

/** undefined while loading; null when GitHub didn't answer with a count. */
function useStarCount() {
  const [stars, setStars] = useState<number | null | undefined>(undefined)

  useEffect(() => {
    const controller = new AbortController()

    fetch(`https://api.github.com/repos/${GITHUB_REPO}`, { signal: controller.signal })
      .then((response) => response.json() as Promise<{ stargazers_count?: number }>)
      .then((data) => setStars(data.stargazers_count ?? null))
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        console.error("Failed to fetch stars:", error)
        setStars(null)
      })

    return () => controller.abort()
  }, [])

  return stars
}

function StarsCount() {
  const stars = useStarCount()

  if (stars === undefined) return <Skeleton className="h-4 w-4" />
  if (stars === null) return null
  return <span className="text-xs text-muted-foreground tabular-nums">{formatStarCount(stars)}</span>
}
