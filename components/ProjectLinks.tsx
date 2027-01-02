import Link from "next/link";
import { caseStudyPath } from "../lib/projects";
import type { Project } from "../typings";

export default function ProjectLinks({ project }: { project: Project }) {
  const title = project.title.trim();
  const caseStudy = caseStudyPath(project);

  return (
    <>
      {caseStudy && (
        <Link href={caseStudy} aria-label={`Read the case study: ${title}`} className="text-link">
          Read the case study
        </Link>
      )}
      {project.linkToBuild && (
        <a href={project.linkToBuild} aria-label={`Try it live: ${title}`} className="text-link">
          Try it live
        </a>
      )}
      {project.linkToRepo && (
        <a href={project.linkToRepo} aria-label={`View the code: ${title}`} className="text-link">
          View the code
        </a>
      )}
    </>
  );
}
