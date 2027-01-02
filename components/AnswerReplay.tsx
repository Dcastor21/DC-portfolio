import { useState } from "react";
import { formatMonthYear } from "../lib/resume-format";
import type { AnswerReplay as Replay } from "../typings";

/** A recorded question, with each step the app took to answer it. */
export default function AnswerReplay({ replay }: { replay: Replay }) {
  const [selected, setSelected] = useState(0);
  const steps = replay.steps ?? [];
  const step = steps[selected] ?? steps[0];
  const recordedOn = formatMonthYear(replay.recordedOn);

  return (
    <div className="flex flex-col gap-6 bg-night-panel p-[clamp(20px,2.6vw,36px)]">
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <p className="flex-[1_1_280px] text-[22px] font-semibold leading-[1.35]">
          “{replay.question}”
        </p>
        {recordedOn && <p className="text-base text-muted">Recorded run, {recordedOn}</p>}
      </div>

      <div className="flex flex-wrap gap-2">
        {steps.map((item, i) => (
          <button
            key={item._key}
            type="button"
            aria-pressed={i === selected}
            onClick={() => setSelected(i)}
            className={`min-h-[64px] flex-[1_1_200px] border border-amber px-4 py-3 text-left text-base leading-[1.3] ${
              i === selected ? "bg-amber text-night-panel" : "hover:bg-night-raised"
            }`}
          >
            <span className="block font-semibold">{item.name}</span>
            {item.time && <span className="block">{item.time}</span>}
          </button>
        ))}
      </div>

      <div aria-live="polite" className="flex min-h-[112px] flex-wrap gap-x-12 gap-y-4">
        <p className="max-w-[60ch] flex-[1_1_280px]">{step.detail}</p>
        {step.evidence && (
          <p className="flex-[1_1_240px] whitespace-pre-line text-base text-muted">{step.evidence}</p>
        )}
      </div>

      {replay.totalTime && (
        <p className="border-t border-line pt-4 font-semibold">
          Question to cited answer: {replay.totalTime}
        </p>
      )}
    </div>
  );
}
