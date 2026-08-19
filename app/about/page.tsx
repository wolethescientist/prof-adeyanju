import type { Metadata } from "next";
import Image from "next/image";
import portrait from "@/public/images/adeyanju-portrait.jpg";
import { Action, Arrow, Eyebrow, PageHeader, Rule, SectionHead } from "../components/ui";
import { atAGlance, education, honours } from "../lib/data";

export const metadata: Metadata = {
  title: "About",
  description:
    "Prof. Ibrahim Adepoju Adeyanju — Professor of Computer Engineering at FUOYE, LAUTECH alumnus, and MD/CEO of Galaxy Backbone Limited.",
};

const memberships = [
  ["COREN", "Registered Computer Engineer"],
  ["Nigerian Young Academy", "Fellow"],
  ["MIT-ETT", "Empowering the Teachers fellow, 2014"],
  ["Nigerian telecoms", "Named among the Top 100 leading personalities"],
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title={
          <>
            An engineer who kept <em>teaching</em>
          </>
        }
        intro="One career built across three countries — Ogbomoso to Aberdeen to Cambridge, and back to a chair in Ekiti before a boardroom in Abuja."
        meta={["Born and educated in Nigeria", "Doctorate, United Kingdom", "Fellowship, United States"]}
      />

      {/* Biography */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-12 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:gap-16">
          <div className="rise prose-body max-w-prose text-[var(--muted-foreground)]">
            <p>
              Ibrahim Adepoju Adeyanju is a Professor of Computer Engineering
              specialising in intelligent systems, and the Managing
              Director/Chief Executive Officer of Galaxy Backbone Limited — the
              ICT and shared-services provider to Nigeria’s federal
              government, under the Ministry of Communications, Innovation and
              Digital Economy.
            </p>
            <p>
              He read Computer Engineering at{" "}
              <a
                href="https://www.lautech.edu.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="ulink text-[var(--foreground)]"
              >
                Ladoke Akintola University of Technology
              </a>{" "}
              and graduated with First Class Honours in 2004, carrying the
              Stephen Awokoya Scholarship for Science Education and a PTDF
              scholarship. A UK Overseas Research Students award took him to{" "}
              <a
                href="https://www.rgu.ac.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="ulink text-[var(--foreground)]"
              >
                Robert Gordon University
              </a>{" "}
              in Aberdeen for an M.Sc. and then a Ph.D. in Computing, where his
              research sat at the intersection of artificial intelligence,
              machine learning and natural language processing. He stayed on for
              an EPSRC-sponsored postdoctoral fellowship in information
              retrieval.
            </p>
            <p>
              In 2012 he joined{" "}
              <a
                href="https://fuoye.edu.ng/members/ibrahim-adeyanju/"
                target="_blank"
                rel="noopener noreferrer"
                className="ulink text-[var(--foreground)]"
              >
                Federal University Oye-Ekiti
              </a>
              , rising to full Professor in the Department of Computer
              Engineering and serving as the university’s pioneer Director
              of Quality Assurance. Two years into that post, MIT selected him
              as an Empowering the Teachers fellow — a programme that prepares
              African engineering faculty to graduate students with world-class
              problem-solving capabilities.
            </p>
            <p>
              He joined Galaxy Backbone in April 2023 as Executive Director for
              Digital Exploration and Technical Services. President Bola Ahmed
              Tinubu appointed him Managing Director in February 2024. He
              remains a professor.
            </p>
          </div>

          <div className="rise">
            <Image
              src={portrait}
              alt="Prof. Ibrahim Adepoju Adeyanju"
              placeholder="blur"
              quality={80}
              sizes="(min-width: 768px) 24rem, 100vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />

            <div className="mt-10">
              <Eyebrow>At a glance</Eyebrow>
              <Rule className="mt-3" />
              <dl>
                {atAGlance.map(([k, v]) => (
                  <div key={k} className="border-b border-[var(--rule)] py-4">
                    <dt className="label">{k}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Education — every institution linked */}
      <section className="border-y border-[var(--rule)] bg-[var(--card)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead
            index="01"
            eyebrow="Education"
            title={
              <>
                Trained on three <em>continents</em>
              </>
            }
            intro="Every degree, and the institution that awarded it."
          />

          <ol className="mt-12">
            {education.map((e) => (
              <li key={e.years + e.degree} className="rise">
                <a
                  href={e.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid gap-2 border-b border-[var(--rule)] py-6 transition-colors duration-200 hover:bg-[var(--accent)]/60 md:grid-cols-[8.5rem_minmax(0,1.4fr)_minmax(0,1fr)_auto] md:items-baseline md:gap-8"
                >
                  <span className="label tabular-nums">{e.years}</span>
                  <span className="display text-[length:var(--step-h3)] leading-tight">
                    {e.degree}
                  </span>
                  <span className="text-sm text-[var(--muted-foreground)]">
                    {e.school}
                  </span>
                  <span className="hidden self-center md:block">
                    <Arrow external />
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Standing */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <SectionHead
          index="02"
          eyebrow="Standing"
          title={
            <>
              Chartered, elected and <em>recognised</em>
            </>
          }
        />

        <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
          <dl className="rise">
            {memberships.map(([title, sub]) => (
              <div key={title} className="border-b border-[var(--rule)] py-5">
                <dt className="display text-[1.375rem] leading-tight">{title}</dt>
                <dd className="mt-1.5 text-sm text-[var(--muted-foreground)]">
                  {sub}
                </dd>
              </div>
            ))}
          </dl>

          <div className="rise">
            <Eyebrow>Scholarships, fellowships and honours</Eyebrow>
            <Rule className="mt-3" />
            <ul>
              {honours.map((h) => (
                <li
                  key={h}
                  className="border-b border-[var(--rule)] py-3.5 text-sm leading-relaxed"
                >
                  {h}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Action href="/recognition" variant="line">
                Awards and press
              </Action>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
