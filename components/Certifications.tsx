import { badgeUrl } from "../lib/image";
import { formatMonthYear } from "../lib/resume-format";
import type { Certification } from "../typings";

/** Every badge at once on larger screens, and a row to swipe on phones. */
export default function Certifications({ certifications }: { certifications: Certification[] }) {
  if (certifications.length === 0) return null;

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="page-width py-[clamp(40px,5vw,72px)]"
    >
      <h2 id="certifications-heading" className="section-title mb-8">
        Certifications
      </h2>
      <ul className="-mx-5 flex snap-x gap-5 overflow-x-auto px-5 pb-4 [scroll-padding-left:20px] sm:mx-0 sm:grid sm:grid-cols-[repeat(auto-fill,minmax(190px,1fr))] sm:gap-x-6 sm:gap-y-10 sm:overflow-visible sm:px-0 sm:pb-0">
        {certifications.map((cert) => {
          const badge = badgeUrl(cert, 140);
          return (
            <li key={cert._id} className="w-[210px] shrink-0 snap-start sm:w-auto">
              <a href={cert.verifyUrl} className="group block">
                <span className="flex aspect-square items-center justify-center bg-ink p-6 text-center font-display text-2xl font-bold leading-tight text-night-panel">
                  {badge ? (
                    <img
                      src={badge}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="h-full max-h-[140px] w-full object-contain"
                    />
                  ) : (
                    <span aria-hidden>{cert.issuer}</span>
                  )}
                </span>
                <span className="mt-4 block font-semibold leading-snug text-amber underline underline-offset-4 group-hover:decoration-2">
                  {cert.title}
                </span>
              </a>
              <p className="mt-1 text-base text-muted">{formatMonthYear(cert.dateIssued)}</p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
