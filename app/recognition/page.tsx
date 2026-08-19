import type { Metadata } from "next";
import { Arrow, Eyebrow, PageHeader, Rule, SectionHead } from "../components/ui";
import { gbbAwards, honours, press } from "../lib/data";

export const metadata: Metadata = {
  title: "Recognition",
  description:
    "Scholarships, fellowships, national honours and press coverage for Prof. Ibrahim Adeyanju and Galaxy Backbone Limited.",
};

export default function RecognitionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Recognition"
        title={
          <>
            For the man, and for the <em>institution</em>
          </>
        }
        intro="Scholarships and fellowships earned over two decades, and the awards Galaxy Backbone has collected since 2024."
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-14 md:grid-cols-2 md:gap-16">
          <div className="rise">
            <Eyebrow>Personal honours</Eyebrow>
            <Rule className="mt-3" />
            <ul>
              {honours.map((h) => (
                <li
                  key={h}
                  className="border-b border-[var(--rule)] py-4 text-sm leading-relaxed sm:text-base"
                >
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <div className="rise">
            <Eyebrow>Galaxy Backbone, under his leadership</Eyebrow>
            <Rule className="mt-3" />
            <ul>
              {gbbAwards.map((a) => (
                <li
                  key={a.award}
                  className="flex items-baseline justify-between gap-6 border-b border-[var(--rule)] py-4"
                >
                  <span className="text-sm leading-relaxed sm:text-base">
                    {a.award}
                  </span>
                  <span className="label shrink-0 tabular-nums">{a.year}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-[var(--muted-foreground)]">
              The company placed first overall in the 2025 Federal Government
              Website Performance Scorecard.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-[var(--rule)] bg-[var(--card)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead
            index="01"
            eyebrow="Selected coverage"
            title={
              <>
                Reported in the <em>national</em> press
              </>
            }
          />

          <ul className="mt-12">
            {press.map((p) => (
              <li key={p.href} className="rise">
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-2 border-b border-[var(--rule)] py-6 transition-colors duration-200 hover:bg-[var(--accent)]/60 sm:flex-row sm:items-baseline sm:gap-8"
                >
                  <span className="label shrink-0 sm:w-40">{p.outlet}</span>
                  <span className="display grow text-[length:var(--step-h3)] leading-[1.25]">
                    {p.title}
                  </span>
                  <span className="hidden shrink-0 self-center sm:block">
                    <Arrow external />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
