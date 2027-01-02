import { isWideCard, paragraphs, projectScene } from "../lib/projects";
import type { Project } from "../typings";
import ProjectLinks from "./ProjectLinks";
import ProjectProof, { hasProof } from "./ProjectProof";
import ProjectResults from "./ProjectResults";
import SceneImage from "./SceneImage";

function Summary({ project, className = "" }: { project: Project; className?: string }) {
  const [first, ...rest] = paragraphs(project.summary);

  return (
    <div className={`space-y-4 ${className}`}>
      {(first || project.headline) && (
        <p>
          {/* Without a result headline, the name is already the heading. */}
          {project.headline && <strong>{project.title.trim()}. </strong>}
          {first}
        </p>
      )}
      {rest.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

function InProgressTag({ project }: { project: Project }) {
  if (project.status !== "in-progress") return null;
  return <p className="mb-3 w-fit bg-night-raised px-3 py-1 text-base font-semibold">In progress</p>;
}

function LeadProject({ project }: { project: Project }) {
  const tools = project.technologies?.map((tool) => tool.title).join(", ");

  return (
    <article>
      <InProgressTag project={project} />
      <h3 className="display max-w-[24ch] text-[clamp(34px,4.8vw,70px)] leading-[1.03] tracking-[-0.025em]">
        {project.headline || project.title.trim()}
      </h3>
      <Summary project={project} className="mb-9 mt-5 max-w-[62ch] text-xl" />

      {hasProof(project) && (
        <div className="relative overflow-hidden px-[clamp(12px,6vw,88px)] pb-[clamp(72px,11vw,168px)] pt-[clamp(20px,5vw,72px)]">
          <SceneImage scene={projectScene(project, 0)} className="!object-[40%_100%]" />
          <div className="relative shadow-[0_28px_60px_rgba(12,22,48,.45)]">
            <ProjectProof project={project} />
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-1">
        <ProjectLinks project={project} />
        {tools && <span className="text-muted">{tools}</span>}
      </div>
      {project.results && project.results.length > 0 && (
        <div className="mt-8">
          <ProjectResults results={project.results} />
        </div>
      )}
    </article>
  );
}

function ProjectCard({ project, index, wide }: { project: Project; index: number; wide: boolean }) {
  return (
    <article className={`min-w-0 ${wide ? "md:col-span-2" : ""}`}>
      <div
        className={`relative flex items-center justify-center overflow-hidden p-[8%] ${
          wide ? "aspect-[4/3] md:aspect-[2/1]" : "aspect-[4/3]"
        }`}
      >
        <SceneImage scene={projectScene(project, index)} />
        {hasProof(project) && (
          <div
            className={`relative w-full shadow-[0_24px_48px_rgba(12,22,48,.38)] ${
              wide ? "max-w-[66%] max-md:max-w-none" : ""
            }`}
          >
            <ProjectProof project={{ ...project, replay: undefined }} />
          </div>
        )}
      </div>
      <div className="mt-6">
        <InProgressTag project={project} />
        <h3
          className={`display leading-[1.08] tracking-[-0.02em] ${
            wide ? "text-[clamp(28px,3.4vw,48px)]" : "text-[clamp(26px,2.6vw,36px)]"
          }`}
        >
          {project.headline || project.title.trim()}
        </h3>
        <Summary project={project} className="mt-2.5 max-w-[58ch]" />
        <div className="mt-1.5 flex flex-wrap gap-x-7">
          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

/** The first project in Sanity leads. The rest share a grid below it. */
export default function Projects({ projects }: { projects: Project[] }) {
  const [lead, ...others] = projects;
  if (!lead) return null;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="page-width py-[clamp(40px,5vw,72px)]"
    >
      <h2 id="projects-heading" className="sr-only">
        Projects
      </h2>
      <LeadProject project={lead} />
      {others.length > 0 && (
        <div className="mt-[clamp(64px,8vw,120px)] grid gap-x-12 gap-y-[clamp(48px,5vw,72px)] md:grid-cols-2">
          {others.map((project, i) => (
            <ProjectCard
              key={project._id}
              project={project}
              index={i + 1}
              wide={isWideCard(i, others.length)}
            />
          ))}
        </div>
      )}
    </section>
  );
}
