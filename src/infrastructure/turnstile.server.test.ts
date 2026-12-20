import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { verifyTurnstileToken } from "./turnstile.server"

const check = { token: "token", secret: "secret", expected: { action: "contact", hostname: "kcdi.example" } }
const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock)
  vi.spyOn(console, "error").mockImplementation(() => {})
  vi.spyOn(console, "warn").mockImplementation(() => {})
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  fetchMock.mockReset()
})

describe("verifyTurnstileToken", () => {
  it("accepts a token issued for this action and hostname", async () => {
    fetchMock.mockResolvedValue(Response.json({ success: true, action: "contact", hostname: "kcdi.example" }))

    expect(await verifyTurnstileToken({ ...check, remoteIp: "203.0.113.1" })).toBe(true)

    const body = fetchMock.mock.calls[0][1]?.body as URLSearchParams
    expect(Object.fromEntries(body)).toEqual({ secret: "secret", response: "token", remoteip: "203.0.113.1" })
  })

  it.each([
    ["an invalid or reused token", { success: false, "error-codes": ["timeout-or-duplicate"] }],
    ["another action", { success: true, action: "login", hostname: "kcdi.example" }],
    ["another hostname", { success: true, action: "contact", hostname: "evil.example" }],
    ["a test key's answer", { success: true, hostname: "example.com" }],
  ])("rejects %s", async (_, result) => {
    fetchMock.mockResolvedValue(Response.json(result))
    expect(await verifyTurnstileToken(check)).toBe(false)
  })

  it("accepts a test key's answer only when nothing is expected", async () => {
    fetchMock.mockResolvedValue(Response.json({ success: true, hostname: "example.com" }))
    expect(await verifyTurnstileToken({ ...check, expected: null })).toBe(true)
  })

  it("rejects when Cloudflare can't be reached or answers with an error", async () => {
    fetchMock.mockRejectedValueOnce(new TypeError("network"))
    expect(await verifyTurnstileToken(check)).toBe(false)

    fetchMock.mockResolvedValueOnce(new Response("oops", { status: 500 }))
    expect(await verifyTurnstileToken(check)).toBe(false)

    fetchMock.mockResolvedValueOnce(new Response("not json"))
    expect(await verifyTurnstileToken(check)).toBe(false)
  })

  it("rejects without calling Cloudflare when the secret is missing", async () => {
    expect(await verifyTurnstileToken({ ...check, secret: "" })).toBe(false)
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
