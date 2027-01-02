import { siteConfig } from "../config/site";
import { imageUrl } from "../lib/image";
import { formatDateRange } from "../lib/resume-format";
import type { Experience, Image } from "../typings";

/** The full list is on the resume, so the homepage keeps to the top points. */
const MAX_POINTS = 2;

type Props = { experiences: Experience[]; photo?: Image };

export default function WorkExperience({ experiences, photo }: Props) {
  if (experiences.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="page-width flex flex-wrap gap-x-16 gap-y-8 py-[clamp(40px,5vw,72px)]"
    >
      <div className="flex flex-[1_1_260px] flex-col gap-7">
        <h2 id="experience-heading" className="section-title">
          Experience
        </h2>
        {photo && (
          <img
            src={imageUrl(photo, 280)}
            alt={`Portrait of ${siteConfig.name}`}
            width={280}
            height={350}
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] h-auto w-[clamp(160px,19.5vw,280px)] object-cover"
          />
        )}
      </div>

      <div className="flex min-w-0 flex-[3_1_420px] flex-col gap-10">
        {experiences.map((job) => (
          <article key={job._id} className="max-w-[64ch]">
            <h3 className="text-[22px] font-bold leading-[1.3]">
              {job.jobTitle.trim()}, {job.company.trim()}
            </h3>
            <p className="mb-2.5 mt-0.5 text-muted">
              {formatDateRange(job.dateStarted, job.dateEnded, job.isCurrentlyWorkingHere)}
            </p>
            {job.description ? (
              <p>{job.description}</p>
            ) : (
              <ul className="list-disc space-y-2 pl-5 marker:text-amber">
                {job.points?.slice(0, MAX_POINTS).map((point) => (
                  <li key={point}>{point.trim()}</li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
