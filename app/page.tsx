import Image from "next/image";
import Link from "next/link";
import portrait from "@/public/images/adeyanju-portrait.jpg";
import team from "@/public/images/team-gbb.jpeg";
import mit from "@/public/images/portrait-mit.png";
import { Action, Arrow, Eyebrow, Rule, SectionHead } from "./components/ui";
import { initiatives, press, research, schools } from "./lib/data";

const explore = [
  { href: "/about", title: "About", desc: "The engineer, the scholar, the chief executive." },
  { href: "/journey", title: "Journey", desc: "Ogbomoso, Aberdeen, Cambridge, Oye-Ekiti, Abuja." },
  { href: "/impact", title: "Impact", desc: "What two years at Galaxy Backbone has built." },
  { href: "/research", title: "Research", desc: "Intelligent systems and Yoruba language technology." },
  { href: "/recognition", title: "Recognition", desc: "Honours, awards and press coverage." },
];

export default function Home() {
  return (
    <>
      {/* ─────────────────────────── MASTHEAD ─────────────────────────── */}
      <section className="mx-auto w-full max-w-6xl px-5 pt-10 pb-16 sm:px-8 sm:pt-16 sm:pb-24">
        <ul className="enter flex flex-wrap items-center gap-x-3 gap-y-1">
          {["Professor of Computer Engineering", "Intelligent Systems", "Abuja, Nigeria"].map(
            (item, i, all) => (
              <li key={item} className="flex items-center gap-3">
                <span className="label">{item}</span>
                {/* Separator trails the item so a wrap never starts a line with it */}
                {i < all.length - 1 && (
                  <span className="h-3 w-px bg-[var(--rule)]" aria-hidden="true" />
                )}
              </li>
            )
          )}
        </ul>

        <h1 className="display mt-7 text-[length:var(--step-name)] sm:mt-9">
          <span className="enter d1 block">Ibrahim</span>
          <span className="enter d2 block pl-[6%] sm:pl-[9%]">Adepoju</span>
          <span className="enter d3 block">
            <em>Adeyanju</em>
          </span>
        </h1>

        <Rule className="mt-9 sm:mt-12" />

        <div className="mt-9 grid gap-10 sm:mt-12 md:grid-cols-[minmax(0,21rem)_minmax(0,1fr)] md:gap-16 lg:grid-cols-[minmax(0,24rem)_minmax(0,1fr)]">
          <figure className="enter-mask d2 -mx-5 sm:mx-0">
            <Image
              src={portrait}
              alt="Prof. Ibrahim Adepoju Adeyanju at the Galaxy Backbone headquarters in Abuja"
              placeholder="blur"
              preload
              quality={80}
              sizes="(min-width: 1024px) 24rem, (min-width: 768px) 21rem, 100vw"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="label mt-3 px-5 sm:px-0">
              Office of the Managing Director, Galaxy Backbone — Abuja
            </figcaption>
          </figure>

          <div className="enter d3">
            <p className="display text-[length:var(--step-h3)] leading-[1.25]">
              Managing Director &amp; Chief Executive Officer of{" "}
              <a
                href="https://galaxybackbone.com.ng/"
                target="_blank"
                rel="noopener noreferrer"
                className="ulink"
              >
                Galaxy Backbone Limited
              </a>{" "}
              — the company that runs the Federal Government of Nigeria’s
              digital infrastructure.
            </p>

            <div className="prose-body mt-7 max-w-prose text-[var(--muted-foreground)]">
              <p>
                Appointed by President Bola Ahmed Tinubu in February 2024, he
                arrived at Nigeria’s sovereign cloud and national fibre
                backbone from two decades in the lecture theatre and the
                laboratory — a route into public infrastructure that almost
                nobody takes.
              </p>
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Action href="/journey">Read the journey</Action>
              <Action href="/impact" variant="line">
                What he has built
              </Action>
            </div>

            {/* Alma mater and academic home — linked, not decorative */}
            <Rule className="mt-11" />
            <Eyebrow className="mt-6">Formed and still teaching at</Eyebrow>
            <ul className="mt-5 grid gap-px bg-[var(--rule)] sm:grid-cols-2">
              {schools.map((s) => (
                <li key={s.abbr}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col bg-[var(--paper)] p-5 transition-colors duration-200 hover:bg-[var(--card)]"
                  >
                    <span className="flex items-start justify-between gap-4">
                      <span className="display text-[1.75rem] leading-none">
                        {s.abbr}
                      </span>
                      <Arrow external />
                    </span>
                    <span className="mt-3 text-sm leading-snug">{s.name}</span>
                    <span className="label mt-2">{s.place}</span>
                    <span className="mt-3 text-xs leading-relaxed text-[var(--muted-foreground)]">
                      {s.role}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ─────────────────────────── DATELINE ─────────────────────────── */}
      <aside className="bg-[var(--ink)] text-[var(--primary-foreground)]">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="label label-invert">
            Appointed by President Bola Ahmed Tinubu · February 2024
          </p>
          <p className="label label-invert">
            Federal Ministry of Communications, Innovation &amp; Digital Economy
          </p>
        </div>
      </aside>

      {/* ─────────────────────────── PROFILE ──────────────────────────── */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHead
          index="01"
          eyebrow="Profile"
          title={
            <>
              A researcher’s habits, applied to <em>public</em>{" "}
              infrastructure
            </>
          }
        />

        <div className="mt-12 grid gap-12 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] md:gap-16">
          <div className="rise prose-body max-w-prose text-[var(--muted-foreground)]">
            <p>
              Before Abuja there was Aberdeen, and before Aberdeen, Ogbomoso.
              Prof. Adeyanju graduated top of his class in Computer Engineering
              at LAUTECH, took an M.Sc. and then a doctorate in Computing at
              Robert Gordon University, and stayed on for an EPSRC-sponsored
              postdoctoral fellowship in information retrieval.
            </p>
            <p>
              He returned to Nigeria to teach. At Federal University Oye-Ekiti he
              rose to Professor of Computer Engineering and became the
              university’s pioneer Director of Quality Assurance — the
              person responsible for the standards everyone else is measured
              against. In 2014 MIT selected him as an Empowering the Teachers
              fellow.
            </p>
            <p>
              He joined Galaxy Backbone in 2023 as Executive Director for Digital
              Exploration and Technical Services, and was appointed Managing
              Director the following February. The institution he now leads
              carries the federal government’s cloud, its fibre and its
              cybersecurity.
            </p>

            <blockquote className="mt-10 border-l border-[var(--primary)] pl-6">
              <p className="display text-[length:var(--step-h3)] leading-[1.3]">
                “The quiet architecture of Nigeria’s digital
                future.”
              </p>
              <cite className="label mt-3 block not-italic">
                BusinessDay, on Galaxy Backbone at twenty
              </cite>
            </blockquote>

            <div className="mt-9">
              <Action href="/about" variant="line">
                Full biography
              </Action>
            </div>
          </div>

          <figure className="rise max-w-[17rem] md:ml-auto">
            <Image
              src={mit}
              alt="Prof. Ibrahim Adeyanju as an MIT Empowering the Teachers fellow, Cambridge"
              placeholder="blur"
              quality={80}
              sizes="17rem"
              className="w-full object-cover"
            />
            <figcaption className="label mt-3">
              MIT Empowering the Teachers fellow — Cambridge, Massachusetts, 2014
            </figcaption>
          </figure>
        </div>
      </section>

      {/* ────────────────────── AT GALAXY BACKBONE ────────────────────── */}
      <section className="border-y border-[var(--rule)] bg-[var(--card)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHead
            index="02"
            eyebrow="At Galaxy Backbone"
            title={
              <>
                Government treated as a <em>platform</em>
              </>
            }
            intro="The Integrated Digital Transformation Strategy runs to 2028. Four of its programmes are already in service across the federation."
          />

          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            <figure className="rise">
              <Image
                src={team}
                alt="Prof. Ibrahim Adeyanju with the executive management team of Galaxy Backbone"
                placeholder="blur"
                quality={80}
                sizes="(min-width: 768px) 32rem, 100vw"
                className="w-full object-cover"
              />
              <figcaption className="label mt-3">
                With Galaxy Backbone’s executive management team, Abuja
              </figcaption>
            </figure>

            <div>
              <ul>
                {initiatives.slice(0, 4).map((item) => (
                  <li key={item.title} className="rise border-b border-[var(--rule)] py-6 first:pt-0">
                    <h3 className="display text-[1.375rem] leading-tight">
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-prose text-sm leading-relaxed text-[var(--muted-foreground)]">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                <Action href="/impact">All six programmes</Action>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────── RESEARCH ─────────────────────────── */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <SectionHead
          index="03"
          eyebrow="Research"
          title={
            <>
              Two decades of published <em>enquiry</em>
            </>
          }
          intro="Peer-reviewed work in artificial intelligence, retrieval and African language technology — including a handwriting corpus and character recognition for Yoruba."
        />

        <dl className="mt-12">
          {research.map((r) => (
            <div
              key={r.area}
              className="rise grid gap-2 border-b border-[var(--rule)] py-7 md:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] md:gap-12"
            >
              <dt className="display text-[1.375rem] leading-tight">{r.area}</dt>
              <dd className="max-w-prose text-sm leading-relaxed text-[var(--muted-foreground)]">
                {r.detail}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-8 flex flex-wrap gap-3">
          <Action
            href="https://scholar.google.com/citations?user=Z97RmFAAAAAJ"
            variant="line"
            external
          >
            Citation record on Google Scholar
          </Action>
          <Action href="/research" variant="line">
            Research areas
          </Action>
        </div>
      </section>

      {/* ──────────────────────────── PRESS ───────────────────────────── */}
      <section className="border-y border-[var(--rule)] bg-[var(--card)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
          <SectionHead
            index="04"
            eyebrow="In the press"
            title={
              <>
                What the papers <em>say</em>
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
                  className="group flex flex-col gap-2 border-b border-[var(--rule)] py-6 transition-colors duration-200 hover:bg-[var(--accent)]/50 sm:flex-row sm:items-baseline sm:gap-8"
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

      {/* ─────────────────────────── EXPLORE ──────────────────────────── */}
      <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <Eyebrow className="rise">Continue</Eyebrow>
        <Rule className="mt-4" />
        <ul>
          {explore.map((e) => (
            <li key={e.href} className="rise">
              <Link
                href={e.href}
                className="group flex items-center gap-6 border-b border-[var(--rule)] py-7 transition-colors duration-200 hover:bg-[var(--card)]"
              >
                <span className="grow">
                  <span className="display block text-[length:var(--step-h2)] leading-none transition-transform duration-300 ease-out sm:group-hover:translate-x-2">
                    {e.title}
                  </span>
                  <span className="mt-2 block text-sm text-[var(--muted-foreground)]">
                    {e.desc}
                  </span>
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
