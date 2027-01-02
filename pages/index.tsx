import type { GetStaticProps } from "next";

import ContactFooter from "../components/ContactFooter";
import GoogleAnalytics from "../components/GoogleAnalytics";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import SiteLayout from "../components/SiteLayout";
import Training from "../components/Training";
import WorkExperience from "../components/WorkExperience";

import { siteConfig } from "../config/site";
import { getPortfolioContent, type PortfolioContent } from "../lib/content";
import { currentCertifications, homepageText, type HomepageText } from "../lib/homepage";

type Props = PortfolioContent & { text: HomepageText };

export default function Home({
  text,
  pageInfo,
  experiences,
  projects,
  skills,
  socials,
  certifications,
  education,
}: Props) {
  return (
    <SiteLayout title={siteConfig.meta.title} description={siteConfig.meta.description} path="">
      <GoogleAnalytics />
      <main id="main">
        <Hero text={text} />
        <Projects projects={projects} />
        <WorkExperience experiences={experiences} photo={pageInfo?.profilePic} />
        <Training skills={skills} certifications={certifications} education={education} />
      </main>
      <ContactFooter closingLine={text.closingLine} socials={socials} />
    </SiteLayout>
  );
}

export const getStaticProps: GetStaticProps<Props> = async () => {
  const content = await getPortfolioContent();
  return {
    props: {
      ...content,
      certifications: currentCertifications(content.certifications, new Date()),
      text: homepageText(content.pageInfo),
    },
    revalidate: 10,
  };
};
