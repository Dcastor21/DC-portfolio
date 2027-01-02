import type { GetStaticPaths, GetStaticProps } from "next";

import ContactFooter from "../../components/ContactFooter";
import GoogleAnalytics from "../../components/GoogleAnalytics";
import ProjectProof, { hasProof } from "../../components/ProjectProof";
import ProjectResults from "../../components/ProjectResults";
import SceneImage from "../../components/SceneImage";
import SiteHeader from "../../components/SiteHeader";
import SiteLayout from "../../components/SiteLayout";

import { siteConfig } from "../../config/site";
import { getPortfolioContent } from "../../lib/content";
import { homepageText } from "../../lib/homepage";
import { imageSize, imageUrl } from "../../lib/image";
import { caseStudyPath, paragraphs, projectScene, type Scene } from "../../lib/projects";
import { formatDateRange } from "../../lib/resume-format";
import type { CaseStudySection, Project, Social } from "../../typings";

type Props = { project: Project; scene: Scene; closingLine: string; socials: Social[] };

function Facts({ project }: { project: Project }) {
  const facts = [
    { label: "My part", value: project.role },
    { label: "Team", value: project.team },
    {
      label: "Timeline",
      value: formatDateRange(project.dateStarted, project.dateEnded, project.isOngoing),
    },
    { label: "Built with", value: project.technologies?.map((tool) => tool.title).join(", ") },
  ].filter((fact) => fact.value);

  return (
    <dl className="flex flex-wrap gap-x-14 gap-y-5">
      {facts.map(({ label, value }) => (
        <div key={label}>
          <dt className="text-muted">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Section({ section }: { section: CaseStudySection }) {
  return (
    <section className="flex flex-wrap gap-x-16 gap-y-4">
      <h2 className="display flex-[1_1_260px] text-[34px] leading-[1.1] tracking-[-0.02em]">
        {section.heading}
      </h2>
      <div className="min-w-0 flex-[3_1_440px] space-y-4">
        {paragraphs(section.body).map((paragraph) => (
          <p key={paragraph} className="max-w-[64ch] whitespace-pre-line">
            {paragraph}
          </p>
        ))}
        {section.image && (
          <img
            src={imageUrl(section.image, 850)}
            alt={section.imageAlt ?? ""}
            {...imageSize(section.image)}
            loading="lazy"
            decoding="async"
            className="h-auto w-full"
          />
        )}
      </div>
    </section>
  );
}

export default function CaseStudy({ project, scene, closingLine, socials }: Props) {
  const title = project.title.trim();

  return (
    <SiteLayout
      title={`${title} | ${siteConfig.name}`}
      description={project.headline || project.summary}
      path={caseStudyPath(project) ?? ""}
    >
      <GoogleAnalytics />
      <SiteHeader />
      <main id="main">
        <div className="page-width pb-14 pt-[clamp(32px,4vw,64px)]">
          <h1 className="display mb-7 max-w-[19ch] text-[clamp(38px,6vw,88px)] leading-[0.99] tracking-[-0.032em]">
            {project.headline || title}
          </h1>
          <div className="mb-9 max-w-[58ch] space-y-4 text-[22px] leading-normal">
            {project.headline && <p className="font-bold">{title}</p>}
            {paragraphs(project.summary).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <Facts project={project} />
          <div className="mt-6 flex flex-wrap gap-x-8">
            {project.linkToBuild && (
              <a href={project.linkToBuild} className="text-link">
                Try it live
              </a>
            )}
            {project.linkToRepo && (
              <a href={project.linkToRepo} className="text-link">
                View the code
              </a>
            )}
          </div>
        </div>

        {hasProof(project) && (
          <div className="relative overflow-hidden">
            <SceneImage scene={scene} />
            <div className="page-width relative pb-[clamp(96px,14vw,220px)] pt-[clamp(32px,5vw,72px)]">
              <div className="mx-auto max-w-[1000px] shadow-[0_28px_60px_rgba(12,22,48,.45)]">
                <ProjectProof project={project} />
              </div>
            </div>
          </div>
        )}

        <div className="page-width flex flex-col gap-[clamp(48px,5vw,72px)] pb-24 pt-[clamp(48px,6vw,88px)]">
          {project.results && project.results.length > 0 && (
            <section className="flex flex-wrap gap-x-16 gap-y-4">
              <h2 className="display flex-[1_1_260px] text-[34px] leading-[1.1] tracking-[-0.02em]">
                Results
              </h2>
              <div className="min-w-0 flex-[3_1_440px]">
                <ProjectResults results={project.results} />
              </div>
            </section>
          )}
          {project.caseStudy?.map((section) => (
            <Section key={section._key} section={section} />
          ))}
        </div>
      </main>
      <ContactFooter closingLine={closingLine} socials={socials} />
    </SiteLayout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const { projects } = await getPortfolioContent();
  return {
    paths: projects.flatMap((project) => caseStudyPath(project) ?? []),
    // Case studies published later are built on their first visit.
    fallback: "blocking",
  };
};

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const { projects, pageInfo, socials } = await getPortfolioContent();
  const index = projects.findIndex((project) => caseStudyPath(project) === `/projects/${params?.slug}`);
  if (index === -1) return { notFound: true, revalidate: 10 };

  return {
    props: {
      project: projects[index],
      scene: projectScene(projects[index], index),
      closingLine: homepageText(pageInfo).closingLine,
      socials,
    },
    revalidate: 10,
  };
};
