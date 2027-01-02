import Head from "next/head";
import type { ReactNode } from "react";
import { siteConfig } from "../config/site";
import { fontVariables } from "../lib/fonts";

type Props = {
  title: string;
  description: string;
  /** Path of this page, used for the canonical URL. */
  path: string;
  children: ReactNode;
};

/** Fonts, colors and metadata shared by the homepage and case studies. */
export default function SiteLayout({ title, description, path, children }: Props) {
  const url = `${siteConfig.url}${path}`;

  return (
    <div className={`${fontVariables} bg-night font-body text-lg leading-[1.55] text-ink`}>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="theme-color" content="#0C1630" />
        <link rel="canonical" href={url} />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${siteConfig.url}${siteConfig.meta.ogImage}`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-amber focus:px-4 focus:py-3 focus:text-night-panel"
      >
        Skip to content
      </a>
      {children}
    </div>
  );
}
