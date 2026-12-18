import { useEffect, useState } from "react"

import { GitHubIcon } from "@/shared/components/icons/github-icon"
import { buttonVariants } from "@/shared/components/ui/button"
import { Skeleton } from "@/shared/components/ui/skeleton"

export function GitHubLink() {
  return (
    <a href="https://github.com/sun-sreng/kcdi" target="_blank" rel="noreferrer" className={buttonVariants({ size: "sm", variant: "ghost", className: "h-8 shadow-none" })}>
      <GitHubIcon />
      <StarsCount />
    </a>
  )
}

function StarsCount() {
  const [stars, setStars] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchStars() {
      try {
        const response = await fetch("https://api.github.com/repos/sun-sreng/kcdi")
        const data = (await response.json()) as { stargazers_count?: number }
        setStars(data.stargazers_count ?? null)
      } catch (error) {
        console.error("Failed to fetch stars:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchStars()
  }, [])

  if (loading) {
    return <Skeleton className="h-4 w-4" />
  }

  if (stars === null) {
    return null
  }

  return <span className="text-xs text-muted-foreground tabular-nums">{stars >= 1000 ? `${(stars / 1000).toFixed(1)}k` : stars.toLocaleString()}</span>
}
