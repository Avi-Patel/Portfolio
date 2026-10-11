import type { GetStaticProps, InferGetStaticPropsType } from "next";

import { Layout } from "@/components/Layout";
import {
  About,
  Contact,
  Education,
  Experience,
  Hero,
  Skills,
} from "@/components/sections";
import { currentRole } from "@/constants/experience";
import { SITE } from "@/constants/site";
import { getDurationString, getWholeYears } from "@/utils/getYears";

type HomeProps = {
  yearsOfExperience: number;
  currentRoleDuration: string;
};

const ONE_DAY_IN_SECONDS = 60 * 60 * 24;

/**
 * Time-derived values are computed on the server so the client never renders
 * a different number than the HTML it hydrates. The page is re-generated daily.
 */
export const getStaticProps: GetStaticProps<HomeProps> = async () => ({
  props: {
    yearsOfExperience: getWholeYears(SITE.careerStart),
    currentRoleDuration: getDurationString(currentRole.from),
  },
  revalidate: ONE_DAY_IN_SECONDS,
});

export default function Home({
  yearsOfExperience,
  currentRoleDuration,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <Layout>
      <Hero yearsOfExperience={yearsOfExperience} />
      <About />
      <Experience currentRoleDuration={currentRoleDuration} />
      <Skills yearsOfExperience={yearsOfExperience} />
      <Education />
      <Contact />
    </Layout>
  );
}
