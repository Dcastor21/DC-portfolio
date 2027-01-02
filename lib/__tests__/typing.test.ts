import { describe, expect, it } from "vitest";
import { typingFrames } from "../typing";

describe("typingFrames", () => {
  it("types each phrase and ends back on the first", () => {
    const frames = typingFrames(["ab", "xy"]).map((frame) => frame.text);
    expect(frames).toEqual(["a", "", "x", "xy", "x", "", "a", "ab"]);
  });

  it("holds every finished phrase long enough to read", () => {
    const frames = typingFrames(["ab", "xy"]);
    expect(frames.filter((frame) => frame.delay >= 1500)).toHaveLength(2);
  });

  it("doesn't animate a single phrase", () => {
    expect(typingFrames(["only one"])).toEqual([]);
  });
});
