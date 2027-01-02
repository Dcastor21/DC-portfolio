import type { Scene } from "../lib/projects";

/** Decorative skyline that fills its positioned parent. */
export default function SceneImage({ scene, className = "" }: { scene: Scene; className?: string }) {
  return (
    <img
      src={`/scenes/${scene}.webp`}
      alt=""
      loading="lazy"
      decoding="async"
      className={`absolute inset-0 h-full w-full object-cover object-[70%_100%] ${className}`}
    />
  );
}
