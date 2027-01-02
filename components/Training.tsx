import { formatMonthYear, groupSkillsByCategory } from "../lib/resume-format";
import type { Certification, Education, Skill } from "../typings";

type Props = { skills: Skill[]; certifications: Certification[]; education: Education[] };

/** Skills on one side; certifications and education on the other. */
export default function Training({ skills, certifications, education }: Props) {
  const groups = groupSkillsByCategory(skills);
  if (groups.length + certifications.length + education.length === 0) return null;

  return (
    <section
      aria-labelledby="training-heading"
      className="page-width flex flex-wrap gap-x-16 gap-y-10 pb-[clamp(64px,7vw,112px)] pt-[clamp(40px,5vw,72px)]"
    >
      <h2 id="training-heading" className="section-title flex-[1_1_260px]">
        Tools and training
      </h2>
      <div className="flex min-w-0 flex-[3_1_420px] flex-wrap gap-x-12 gap-y-8">
        <ul className="flex flex-[1_1_260px] flex-col gap-3.5">
          {groups.map(({ category, items }) => (
            <li key={category}>
              <strong>{category}.</strong> {items.join(", ")}
            </li>
          ))}
        </ul>
        <ul className="flex flex-[1_1_260px] flex-col gap-3.5">
          {certifications.map((cert) => (
            <li key={cert._id}>
              <a
                href={cert.verifyUrl}
                className="font-semibold text-amber underline underline-offset-4 hover:decoration-2"
              >
                {cert.title}
              </a>
              <span className="text-muted">, {formatMonthYear(cert.dateIssued)}</span>
            </li>
          ))}
          {education.map(({ _id, degree, school }) => (
            <li key={_id}>{[degree, school].filter(Boolean).join(", ")}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
