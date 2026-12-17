import { createIsomorphicFn } from "@tanstack/react-start"
import { getRequestUrl } from "@tanstack/react-start/server"

/**
 * Origin the site is served from (workers.dev, a custom domain or localhost),
 * for absolute URLs such as share images. Read from the incoming request on
 * the server and from the address bar in the browser.
 */
export const getSiteOrigin = createIsomorphicFn()
  .server(() => getRequestUrl().origin)
  .client(() => window.location.origin)
