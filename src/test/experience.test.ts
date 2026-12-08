import { describe, expect, it } from "vitest";

import { EXPERIENCE } from "@/lib/content";

describe("Gies Online Programs career details", () => {
  it("starts in September 2026 and remains current", () => {
    const role = EXPERIENCE.find((entry) => entry.id === "gies-online");

    expect(role?.dates).toBe("Sep 2026 – Current");
  });

  it("includes both courses the graduate mentor supports", () => {
    const role = EXPERIENCE.find((entry) => entry.id === "gies-online");

    expect(role?.courses).toEqual([
      "Big data analytics in Finance",
      "Microeconomics for business",
    ]);
  });
});