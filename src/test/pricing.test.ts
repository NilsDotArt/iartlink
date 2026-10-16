import { describe, it, expect } from "vitest";
import { submissionPriceCents } from "@/lib/pricing";

describe("submission pricing", () => {
  it("charges $20 for 1 image", () => expect(submissionPriceCents(1)).toBe(2000));
  it("charges $20 for 4 images", () => expect(submissionPriceCents(4)).toBe(2000));
  it("charges $5 per image beyond 4", () => expect(submissionPriceCents(6)).toBe(3000));
});
