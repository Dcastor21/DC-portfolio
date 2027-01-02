import type { ProjectResult } from "../typings";

/** Measured outcomes, such as eval scores. */
export default function ProjectResults({ results }: { results?: ProjectResult[] }) {
  if (!results?.length) return null;

  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,200px),1fr))] gap-x-10 gap-y-7">
      {results.map(({ _key, value, label, note }) => (
        <div key={_key} className="flex flex-col-reverse justify-end">
          <dt>
            {label}
            {note && <span className="block text-base text-muted">{note}</span>}
          </dt>
          <dd className="text-[28px] font-bold leading-[1.3]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
