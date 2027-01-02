import { imageSize, imageUrl } from "../lib/image";
import { completeReplay } from "../lib/projects";
import type { Project } from "../typings";
import AnswerReplay from "./AnswerReplay";

export function hasProof(project: Project): boolean {
  return Boolean(completeReplay(project) || project.videoUrl || project.image);
}

/** The strongest evidence a project has: its replay, then video, then image. */
export default function ProjectProof({ project }: { project: Project }) {
  const replay = completeReplay(project);
  if (replay) return <AnswerReplay replay={replay} />;

  if (project.videoUrl) {
    return (
      <video
        controls
        muted
        playsInline
        preload="metadata"
        src={project.videoUrl}
        poster={project.image ? imageUrl(project.image, 1000) : undefined}
        aria-label={`Recording of ${project.title.trim()}`}
        className="block w-full bg-night-panel"
      />
    );
  }

  if (!project.image) return null;
  return (
    <img
      src={imageUrl(project.image, 1000)}
      alt={project.imageAlt ?? `Screenshot of ${project.title.trim()}`}
      {...imageSize(project.image)}
      loading="lazy"
      decoding="async"
      className="block h-auto w-full"
    />
  );
}
