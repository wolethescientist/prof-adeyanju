import type { Metadata } from "next";
import { Action, Arrow, PageHeader } from "../components/ui";
import { timeline } from "../lib/data";

export const metadata: Metadata = {
  title: "Journey",
  description:
    "From First Class Honours at LAUTECH to MD/CEO of Galaxy Backbone — six chapters in the career of Prof. Ibrahim Adeyanju.",
};

export default function JourneyPage() {
  return (
    <>
      <PageHeader
        eyebrow="The journey"
        title={
          <>
            Ogbomoso to <em>Abuja</em>, by way of Aberdeen
          </>
        }
        intro="Six chapters, twenty-five years. Each entry links to the institution."
        meta={["1999 — present", "Six posts", "Four institutions"]}
      />

      <section className="mx-auto w-full max-w-5xl px-5 py-14 sm:px-8 sm:py-20">
        <ol>
          {timeline.map((t, i) => (
            <li
              key={t.period}
              className="rise grid gap-x-8 gap-y-3 border-t border-[var(--rule)] py-10 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:py-12"
            >
              {/* Chapter number, set as a serif figure rather than a dot on a line */}
              <span
                className="display text-[2.5rem] leading-none text-[var(--primary)]/25 tabular-nums"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div>
                <p className="label">{t.period}</p>
                <h2 className="display mt-3 text-[length:var(--step-h2)] leading-[1.08]">
                  {t.title}
                </h2>
                <a
                  href={t.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-2 text-sm text-[var(--primary)]"
                >
                  <span className="ulink">{t.org}</span>
                  <Arrow external />
                </a>
                <p className="mt-5 max-w-2xl leading-relaxed text-[var(--muted-foreground)]">
                  {t.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[var(--rule)] bg-[var(--ink)] text-[var(--primary-foreground)]">
        <div className="mx-auto w-full max-w-5xl px-5 py-20 sm:px-8 sm:py-24">
          <p className="label label-invert">
            The story continues
          </p>
          <h2 className="display mt-6 max-w-2xl text-[length:var(--step-h1)]">
            What has two years of this leadership <em>delivered</em>?
          </h2>
          <div className="mt-10">
            <Action
              href="/impact"
              className="bg-[var(--primary-foreground)] text-[var(--ink)] hover:bg-white"
            >
              The record at Galaxy Backbone
            </Action>
          </div>
        </div>
      </section>
    </>
  );
}
