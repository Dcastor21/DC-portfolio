import { motion } from "framer-motion";
import React from "react";
import { imageUrl, techIconUrl } from "../lib/image";
import { Project } from "../typings";

type Props = { projects: Project[] };

export default function Projects({ projects }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className=" h-screen relative flex overflow-hidden flex-col text-left md:flex-row max-w-full justify-evenly mx-auto items-center z-0"
    >
      <h3 className="absolute top-20 md:top-24 uppercase tracking-[20px] text-gray-500 text-xl md:text-2xl">
        Projects
      </h3>

      <div className="relative w-full flex overflow-x-scroll overflow-y-hidden snap-x snap-mandatory z-20 scrollbar-thin scrollbar-track-gray-400/20 scrollbar-thumb-darkGreen/80">
        {projects?.map((project, i) => (
          <div
            key={project._id}
            className="w-screen flex-shrink-0 snap-center flex flex-col space-y-5 items-center justify-center p-10 md:p-44 h-screen"
          >
            {project.image && (
              <motion.img
                initial={{ y: -100, opacity: 0 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2 }}
                viewport={{ once: true }}
                className=" h-28 xl:h-80 md:h-72 object-contain"
                src={imageUrl(project?.image, 700)}
                alt={`Screenshot of ${project.title}`}
                loading="lazy"
              />
            )}

            <div className="space-y-5 md:space-y-10 px-0 md:px-10 max-w-6xl">
              <h4 className="text-lg md:text-2xl lg:text-4xl font-semibold text-center">
                <span className="underline decoration-darkGreen/50">
                  Project {i + 1}:
                </span>{" "}
                {project?.title}
              </h4>
              {project.status === "in-progress" && (
                <p className="mx-auto w-fit rounded-full bg-white px-3 py-1 text-sm font-medium text-darkGreen">
                  In progress
                </p>
              )}
              <div className="flex items-center space-x-2 justify-center ">
                {project?.technologies?.map((technology) => (
                  <img
                    key={technology._id}
                    className="h-10 w-10 rounded-full object-cover"
                    src={techIconUrl(technology, 40)}
                    alt={technology.title}
                    loading="lazy"
                  />
                ))}
              </div>

              <p className="text-sm md:text-md lg:text-lg text-justify ">
                {project?.summary}
              </p>

              {(project.linkToBuild || project.linkToRepo) && (
                <div className="flex justify-center gap-3">
                  {project.linkToBuild && (
                    <a
                      href={project.linkToBuild}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Live demo of ${project.title}`}
                      className="rounded-full border border-darkGreen bg-darkGreen px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-darkGreen/90"
                    >
                      Live demo
                    </a>
                  )}
                  {project.linkToRepo && (
                    <a
                      href={project.linkToRepo}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Source code for ${project.title}`}
                      className="rounded-full border border-darkGreen bg-white px-5 py-2 text-sm font-medium text-darkGreen transition-colors hover:bg-lightBackground"
                    >
                      View code
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="w-full absolute top-[20%] md:top-[30%] bg-darkGreen/40 left-0 h-[500px] -skew-y-12"></div>
    </motion.div>
  );
}
