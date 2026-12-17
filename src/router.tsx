import { createRouter } from "@tanstack/react-router"

import { DefaultCatchBoundary } from "@/shared/components/default-catch-boundary"
import { NotFound } from "@/shared/components/not-found"

import { routeTree } from "./routeTree.gen"

export function getRouter() {
  return createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    defaultErrorComponent: DefaultCatchBoundary,
    defaultNotFoundComponent: NotFound,
  })
}
