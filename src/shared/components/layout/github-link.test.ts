import { describe, expect, it } from "vitest"

import { formatStarCount } from "./github-link"

describe("formatStarCount", () => {
  it("shows small counts in full and large ones in thousands", () => {
    expect(formatStarCount(950)).toBe("950")
    expect(formatStarCount(1234)).toBe("1.2k")
  })
})
