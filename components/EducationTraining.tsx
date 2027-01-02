import { formatDateRange } from "../lib/resume-format";
import type { Education } from "../typings";

export default function EducationTraining({ education }: { education: Education[] }) {
  if (education.length === 0) return null;

  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="page-width flex flex-wrap gap-x-16 gap-y-8 pb-[clamp(64px,7vw,112px)] pt-[clamp(40px,5vw,72px)]"
    >
      <h2 id="education-heading" className="section-title flex-[1_1_260px]">
        Education and training
      </h2>
      <div className="flex min-w-0 flex-[3_1_420px] flex-col gap-8">
        {education.map(({ _id, school, degree, location, dateStarted, dateEnded }) => {
          const details = [degree && school, location, formatDateRange(dateStarted, dateEnded)];
          return (
            <article key={_id}>
              <h3 className="text-[22px] font-bold leading-[1.3]">{degree || school}</h3>
              <p className="mt-0.5 text-muted">{details.filter(Boolean).join(", ")}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
}
