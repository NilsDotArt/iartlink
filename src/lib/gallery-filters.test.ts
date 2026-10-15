import { expect, test } from "vitest";
import { matchesFilters } from "./gallery-filters";
const base = { media: "Oil on canvas", placement: null, price_cents: 50000 };
const f = { price: "all", medium: "", collection: "all" };
test("under $1,000 includes $500", () => expect(matchesFilters(base, { ...f, price: "u1000" })).toBe(true));
test("under $1,000 excludes $1,000", () => expect(matchesFilters({ ...base, price_cents: 100000 }, { ...f, price: "u1000" })).toBe(false));
test("price on request excluded from price ranges", () => expect(matchesFilters({ ...base, price_on_request: true }, { ...f, price: "u1000" })).toBe(false));
test("award winners only", () => expect(matchesFilters(base, { ...f, collection: "awards" })).toBe(false));
test("category filter matches exact subject", () => expect(matchesFilters({ ...base, subject: "Landscape" }, { ...f, subject: "Portrait" })).toBe(false));
