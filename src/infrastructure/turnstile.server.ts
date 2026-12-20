const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"
const SITEVERIFY_TIMEOUT_MS = 10_000

/** The always-passing test secret, the pair of the test site key in turnstile.ts. Use it in dev only. */
export const TURNSTILE_TEST_SECRET = "1x0000000000000000000000000000000AA"

interface SiteverifyResult {
  success: boolean
  action?: string
  hostname?: string
  "error-codes"?: string[]
}

export interface TurnstileCheck {
  token: string
  secret: string
  remoteIp?: string
  /** What the token must have been issued for. Null skips the check: test keys report neither value. */
  expected: { action: string; hostname: string } | null
}

/**
 * Asks Cloudflare whether a Turnstile token is genuine, unused and issued for
 * this form on this site. Any failure to get an answer counts as a "no".
 */
export async function verifyTurnstileToken({ token, secret, remoteIp, expected }: TurnstileCheck): Promise<boolean> {
  if (!secret) {
    console.error("Turnstile check failed: TURNSTILE_SECRET is not set")
    return false
  }

  const body = new URLSearchParams({ secret, response: token })
  if (remoteIp) body.set("remoteip", remoteIp)

  let result: SiteverifyResult
  try {
    const response = await fetch(SITEVERIFY_URL, { method: "POST", body, signal: AbortSignal.timeout(SITEVERIFY_TIMEOUT_MS) })
    if (!response.ok) throw new Error(`siteverify responded ${response.status}`)
    result = await response.json()
  } catch (error) {
    console.error("Turnstile check failed", error)
    return false
  }

  const isExpected = expected === null || (result.action === expected.action && result.hostname === expected.hostname)
  if (result.success === true && isExpected) return true

  console.warn("Turnstile token rejected", { errorCodes: result["error-codes"], action: result.action, hostname: result.hostname })
  return false
}
