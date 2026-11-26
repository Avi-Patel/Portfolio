import type { GetStaticProps, InferGetStaticPropsType } from "next";
import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, Download, Printer } from "lucide-react";

import { CoverLetterSheet } from "@/components/resume/CoverLetterSheet";
import { SITE } from "@/constants/site";
import { getWholeYears } from "@/utils/getYears";

const TOOLBAR_BUTTON =
  "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors";

type Props = { yearsOfExperience: number; date: string };

export const getStaticProps: GetStaticProps<Props> = async () => ({
  props: {
    yearsOfExperience: getWholeYears(SITE.careerStart),
    date: new Date().toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  },
  revalidate: 60 * 60 * 24,
});

export default function CoverLetterPage({
  yearsOfExperience,
  date,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return (
    <>
      <Head>
        <title>{`${SITE.name} — Cover letter`}</title>
        <meta name="robots" content="noindex" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <div className="min-h-screen bg-neutral-200 text-neutral-900 print:bg-white">
        <div className="sticky top-0 z-10 border-b border-neutral-300 bg-white/90 backdrop-blur print:hidden">
          <div className="mx-auto flex max-w-[210mm] items-center justify-between gap-4 px-4 py-3">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-neutral-900"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Portfolio
            </Link>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className={`${TOOLBAR_BUTTON} border border-neutral-300 text-neutral-700 hover:bg-neutral-100`}
              >
                <Printer className="size-4" aria-hidden />
                Print
              </button>
              <a
                href={SITE.coverLetter}
                download
                className={`${TOOLBAR_BUTTON} bg-neutral-900 text-white hover:bg-neutral-700`}
              >
                <Download className="size-4" aria-hidden />
                Download PDF
              </a>
            </div>
          </div>
        </div>
        <main className="mx-auto max-w-[210mm] px-4 py-8 print:max-w-none print:p-0">
          <CoverLetterSheet yearsOfExperience={yearsOfExperience} date={date} />
        </main>
      </div>
    </>
  );
}
