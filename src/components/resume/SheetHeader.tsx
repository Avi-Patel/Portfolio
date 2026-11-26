import { RESUME } from "@/constants/resume";
import { SITE } from "@/constants/site";

export const SheetHeader = () => (
  <header className="flex items-start justify-between gap-10 border-b-2 border-neutral-900 pb-4">
    <div>
      <h1 className="font-display text-[26pt] leading-none font-bold tracking-tight text-neutral-900">
        {SITE.name}
      </h1>
      <p className="mt-2.5 text-[11pt] font-semibold text-amber-700">{RESUME.title}</p>
      <p className="mt-1 text-[9pt] text-neutral-600">{RESUME.tagline}</p>
    </div>
    <ul className="shrink-0 space-y-1 text-[8.5pt] text-neutral-700">
      {RESUME.contacts.map(({ label, text, href, icon: Icon }) => (
        <li key={label} className="flex items-center justify-end gap-2">
          <Icon className="size-3 text-amber-700" aria-hidden />
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-neutral-300 underline-offset-2 hover:decoration-neutral-800"
          >
            {text}
          </a>
        </li>
      ))}
    </ul>
  </header>
);
