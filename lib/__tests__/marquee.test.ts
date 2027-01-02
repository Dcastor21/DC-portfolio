import { describe, expect, it } from "vitest";
import { fillRow } from "../marquee";

describe("fillRow", () => {
  it("repeats whole sets, so the loop is seamless", () => {
    const row = fillRow(["a", "b", "c", "d", "e"]);
    expect(row).toHaveLength(20);
    expect(row.slice(5, 10)).toEqual(["a", "b", "c", "d", "e"]);
  });

  it("leaves a long list alone and handles an empty one", () => {
    const long = Array.from({ length: 30 }, (_, i) => i);
    expect(fillRow(long)).toEqual(long);
    expect(fillRow([])).toEqual([]);
  });
});
