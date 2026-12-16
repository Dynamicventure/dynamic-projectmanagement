import { describe, expect, it } from "vitest";
import { formatData, formatEuro } from "./format";

describe("formatEuro", () => {
  it("formatta in euro con separatori italiani", () => {
    expect(formatEuro(1500).replace(/\s/g, " ")).toBe("1.500,00 €");
  });
});

describe("formatData", () => {
  it("formatta gg/mm/aaaa", () => {
    expect(formatData("2026-12-16T12:00:00Z")).toBe("16/12/2026");
  });
});
