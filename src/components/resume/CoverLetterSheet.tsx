import { SheetHeader } from "@/components/resume/SheetHeader";
import { COVER_LETTER, coverLetterParagraphs } from "@/constants/coverLetter";
import { SITE } from "@/constants/site";

export const CoverLetterSheet = ({
  yearsOfExperience,
  date,
}: {
  yearsOfExperience: number;
  date: string;
}) => (
  <article className="bg-white px-[16mm] py-[14mm] text-[10pt] leading-[1.6] text-neutral-800 shadow-xl print:p-0 print:shadow-none">
    <SheetHeader />
    <p className="mt-8 text-neutral-500">{date}</p>
    <p className="mt-6">Dear {COVER_LETTER.addressee},</p>
    <div className="mt-4 space-y-4">
      {coverLetterParagraphs(yearsOfExperience).map((paragraph) => (
        <p key={paragraph} className="text-pretty">
          {paragraph}
        </p>
      ))}
    </div>
    <p className="mt-8">{COVER_LETTER.closing},</p>
    <p className="mt-6 font-display text-[12pt] font-bold text-neutral-900">{SITE.name}</p>
  </article>
);
