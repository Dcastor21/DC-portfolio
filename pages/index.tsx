import type { GetStaticProps } from "next";

import Certifications from "../components/Certifications";
import ContactFooter from "../components/ContactFooter";
import EducationTraining from "../components/EducationTraining";
import GoogleAnalytics from "../components/GoogleAnalytics";
import Hero from "../components/Hero";
import Projects from "../components/Projects";
import SiteLayout from "../components/SiteLayout";
import Tools from "../components/Tools";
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
        <Tools skills={skills} />
        <Certifications certifications={certifications} />
        <EducationTraining education={education} />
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
