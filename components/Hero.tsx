import Head from "next/head";
import Link from "next/link";
import { siteConfig } from "../config/site";
import type { HomepageText } from "../lib/homepage";
import { useTypedHeadline } from "../lib/useTypedHeadline";
import SiteHeader from "./SiteHeader";

const TOGGLE_LABEL = {
  playing: "Pause headline",
  paused: "Resume headline",
  done: "Replay headline",
};

export default function Hero({ text }: { text: HomepageText }) {
  const { headlineStart, headlinePhrases, intro } = text;
  const typed = useTypedHeadline(headlinePhrases);

  return (
    <div className="relative overflow-hidden bg-night-deep">
      <Head>
        <link rel="preload" as="image" href="/scenes/night.webp" />
      </Head>
      <img
        src="/scenes/night.webp"
        alt=""
        className="absolute bottom-0 left-0 h-[clamp(540px,59.8vw,1500px)] w-full object-cover object-[72%_100%]"
      />

      <div className="relative">
        <SiteHeader />
        <div className="page-width pb-[clamp(330px,27vw,700px)] pt-[clamp(28px,3.6vw,64px)]">
          <h1 className="display text-[clamp(35px,7.4vw,112px)] leading-none tracking-[-0.035em]">
            <span className="block">{headlineStart} </span>
            <span className="sr-only">{headlinePhrases[0]}</span>
            {/* Every phrase is laid out unseen in the same cell, so the tallest
                one reserves the space and nothing below moves while typing. */}
            <span aria-hidden className="grid [&>*]:[grid-area:1/1]">
              {headlinePhrases.map((phrase) => (
                <span key={phrase} className="invisible">
                  {phrase}
                </span>
              ))}
              <span>
                {typed.text}
                {typed.status !== "done" && (
                  <span className="ml-[0.06em] inline-block h-[0.78em] w-[0.06em] bg-amber" />
                )}
              </span>
            </span>
          </h1>

          <p className="mt-[clamp(20px,2vw,30px)] max-w-[46ch] text-[clamp(19px,1.6vw,22px)] leading-normal">
            {intro}
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="rounded border-[1.5px] border-amber bg-amber px-[26px] py-3.5 font-semibold text-night-panel hover:bg-sunrise"
            >
              See the projects
            </a>
            <Link
              href={siteConfig.resumePath}
              className="rounded border-[1.5px] border-amber bg-night-panel px-[26px] py-3.5 font-semibold text-amber hover:bg-night-raised"
            >
              Open résumé
            </Link>
            {typed.canPlay && (
              <button
                type="button"
                onClick={typed.toggle}
                aria-label={TOGGLE_LABEL[typed.status]}
                title={TOGGLE_LABEL[typed.status]}
                className="flex w-[52px] items-center justify-center"
              >
                <svg aria-hidden width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
                  <path d={typed.status === "playing" ? "M4 3h4v14H4zM12 3h4v14h-4z" : "M5 3l12 7-12 7z"} />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
