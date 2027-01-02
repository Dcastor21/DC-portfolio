import { useState } from "react";
import { techIconUrl } from "../lib/image";
import { fillRow } from "../lib/marquee";
import { groupSkillsByCategory, sortSkillsByCategory } from "../lib/resume-format";
import type { Skill } from "../typings";

const SECONDS_PER_TILE = 3.5;

function Tile({ skill, className = "" }: { skill: Skill; className?: string }) {
  const icon = techIconUrl(skill, 64);

  return (
    <div
      className={`flex h-[148px] w-[148px] shrink-0 flex-col items-center justify-center gap-3 bg-ink px-3 text-center text-base font-semibold leading-tight text-night-panel ${className}`}
    >
      {icon && <img src={icon} alt="" className="h-14 w-16 object-contain" />}
      {skill.title}
    </div>
  );
}

/**
 * A moving row of logos, with every tool listed by category below it. The row
 * is decorative and hidden from screen readers, since the list says the same.
 */
export default function Tools({ skills }: { skills: Skill[] }) {
  const [paused, setPaused] = useState(false);
  const named = sortSkillsByCategory(skills.filter((skill) => skill.title));
  if (named.length === 0) return null;

  const row = fillRow(named);

  return (
    <section aria-labelledby="tools-heading" className="py-[clamp(40px,5vw,72px)]">
      <div className="page-width mb-8 flex items-center justify-between gap-6">
        <h2 id="tools-heading" className="section-title">
          Languages and tools
        </h2>
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play the moving logos" : "Pause the moving logos"}
          className="flex h-12 w-12 shrink-0 items-center justify-center motion-reduce:hidden"
        >
          <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
            <path d={paused ? "M5 3l12 7-12 7z" : "M4 3h4v14H4zM12 3h4v14h-4z"} />
          </svg>
        </button>
      </div>

      <div aria-hidden className="overflow-hidden">
        <div
          className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:hidden"
          style={{
            animationDuration: `${row.length * SECONDS_PER_TILE}s`,
            ...(paused && { animationPlayState: "paused" }),
          }}
        >
          {[...row, ...row].map((skill, i) => (
            <Tile key={i} skill={skill} className="mr-4" />
          ))}
        </div>
        <div className="page-width hidden flex-wrap gap-4 motion-reduce:flex">
          {named.map((skill) => (
            <Tile key={skill._id} skill={skill} />
          ))}
        </div>
      </div>

      <dl className="page-width mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,300px),1fr))] gap-x-12 gap-y-6">
        {groupSkillsByCategory(named).map(({ category, items }) => (
          <div key={category}>
            <dt className="font-bold">{category}</dt>
            <dd className="text-muted">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
