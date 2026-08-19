import type { Metadata } from "next";
import Image from "next/image";
import phd from "@/public/images/portrait-2.jpg";
import { Action, PageHeader, SectionHead } from "../components/ui";
import { research } from "../lib/data";

export const metadata: Metadata = {
  title: "Research",
  description:
    "Artificial intelligence, machine learning, natural language processing and Yoruba language technology — the published research of Prof. Ibrahim Adeyanju.",
};

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        eyebrow="Research & academia"
        title={
          <>
            Intelligent systems, and a language that <em>needed</em> them
          </>
        }
        intro="Peer-reviewed journal articles and conference papers spanning pattern recognition, case-based reasoning, automated grading — and a handwriting corpus built so that Yoruba could be read by machine."
        meta={["Robert Gordon University", "Federal University Oye-Ekiti", "Indexed on Google Scholar"]}
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <dl>
          {research.map((r, i) => (
            <div
              key={r.area}
              className="rise grid gap-x-10 gap-y-3 border-b border-[var(--rule)] py-8 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1.15fr)] md:items-baseline"
            >
              <dt className="label tabular-nums order-first" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </dt>
              <dt className="display text-[length:var(--step-h3)] leading-tight">
                {r.area}
              </dt>
              <dd className="max-w-prose text-sm leading-relaxed text-[var(--muted-foreground)] md:text-base">
                {r.detail}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-[var(--rule)] bg-[var(--card)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16 md:items-center">
            <figure className="rise">
              <Image
                src={phd}
                alt="Ibrahim Adeyanju at his doctoral graduation, Robert Gordon University, Aberdeen"
                placeholder="blur"
                quality={80}
                sizes="(min-width: 768px) 32rem, 100vw"
                className="w-full object-cover"
              />
              <figcaption className="label mt-3">
                Doctoral graduation — Robert Gordon University, Aberdeen, 2011
              </figcaption>
            </figure>

            <div>
              <SectionHead
                index="01"
                eyebrow="Publications"
                title={
                  <>
                    Work that is still being <em>cited</em>
                  </>
                }
              />
              <p className="rise mt-8 max-w-prose leading-relaxed text-[var(--muted-foreground)]">
                His doctoral and postdoctoral research at Robert Gordon
                University concerned textual case-based reasoning and
                information retrieval, sponsored by the EPSRC. The work he
                carried back to Nigeria turned toward problems local systems had
                largely ignored — among them Yoruba character recognition, a
                handwriting corpus for the language, and automated grading for
                large classes.
              </p>
              <div className="mt-9">
                <Action
                  href="https://scholar.google.com/citations?user=Z97RmFAAAAAJ"
                  external
                >
                  Full citation record on Google Scholar
                </Action>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
