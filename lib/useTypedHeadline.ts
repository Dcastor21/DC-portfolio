import { useCallback, useEffect, useMemo, useState } from "react";
import { typingFrames } from "./typing";

type Status = "done" | "playing" | "paused";

/**
 * Plays the headline once after load. Visitors who prefer reduced motion see
 * the finished headline, and can still press play.
 */
export function useTypedHeadline(phrases: string[]) {
  const frames = useMemo(() => typingFrames(phrases), [phrases]);
  const [status, setStatus] = useState<Status>("done");
  const [next, setNext] = useState(0);

  useEffect(() => {
    if (frames.length === 0) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!reducedMotion.matches) setStatus("playing");

    const stop = () => {
      if (!reducedMotion.matches) return;
      setStatus("done");
      setNext(0);
    };
    reducedMotion.addEventListener("change", stop);
    return () => reducedMotion.removeEventListener("change", stop);
  }, [frames]);

  useEffect(() => {
    if (status !== "playing") return;
    if (next >= frames.length) {
      setStatus("done");
      setNext(0);
      return;
    }
    const timer = setTimeout(() => setNext(next + 1), frames[next].delay);
    return () => clearTimeout(timer);
  }, [status, next, frames]);

  const toggle = useCallback(
    () => setStatus((current) => (current === "playing" ? "paused" : "playing")),
    []
  );

  return {
    text: next === 0 ? phrases[0] : frames[next - 1].text,
    status,
    canPlay: frames.length > 0,
    toggle,
  };
}
