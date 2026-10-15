import { describe, expect, it } from "vitest";
import { CATEGORY_FIELDS, MEDIUM_CATEGORIES } from "./art-categories";

describe("discovery categories", () => {
  it("provides ten distinct categories for the two five-work rows", () => {
    expect(MEDIUM_CATEGORIES).toHaveLength(10);
    expect(new Set(MEDIUM_CATEGORIES).size).toBe(10);
  });
  it("makes the additional ceramics category available to artwork forms", () => {
    expect(CATEGORY_FIELDS.find((field) => field.key === "medium_category")?.options).toContain("Ceramics");
  });
});