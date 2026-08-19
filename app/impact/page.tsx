import type { Metadata } from "next";
import Image from "next/image";
import team from "@/public/images/team-gbb.jpeg";
import { Action, PageHeader, SectionHead } from "../components/ui";
import { initiatives } from "../lib/data";

export const metadata: Metadata = {
  title: "Impact",
  description:
    "1Government Cloud, GovMail, Project 774 and Fibre-to-Hostel — the programmes delivered at Galaxy Backbone under Prof. Ibrahim Adeyanju.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="At Galaxy Backbone"
        title={
          <>
            Building the backbone of a <em>digital</em> federation
          </>
        }
        intro="The Integrated Digital Transformation Strategy, 2023 to 2028, treats federal digital infrastructure as a platform every ministry, department and agency can build on. These are its programmes."
        meta={["Sovereign cloud", "National fibre", "Government services", "Cybersecurity"]}
      />

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <ol className="grid gap-px bg-[var(--rule)] sm:grid-cols-2">
          {initiatives.map((item) => (
            <li
              key={item.title}
              className="rise flex flex-col bg-[var(--paper)] p-6 sm:p-8"
            >
              <h2 className="display text-[length:var(--step-h3)] leading-tight">
                {item.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                {item.detail}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:px-8 sm:pb-24">
        <figure className="rise">
          <Image
            src={team}
            alt="Prof. Ibrahim Adeyanju with the executive management team of Galaxy Backbone, Abuja"
            placeholder="blur"
            quality={80}
            sizes="(min-width: 1152px) 64rem, 100vw"
            className="w-full object-cover"
          />
          <figcaption className="label mt-3">
            The executive management team — Olusegun Olulade, Muhammed Sani
            Ibrahim and Olumbe Akinkugbe
          </figcaption>
        </figure>
      </section>

      <section className="border-y border-[var(--rule)] bg-[var(--card)]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <SectionHead
            index="01"
            eyebrow="Government as a platform"
            title={
              <>
                A sovereign digital <em>foundation</em>
              </>
            }
          />

          <div className="mt-12 grid gap-12 md:grid-cols-2 md:gap-16">
            <div className="rise prose-body max-w-prose text-[var(--muted-foreground)]">
              <p>
                Galaxy Backbone’s partnership with WIOCC deepens the
                national fibre backbone; a 24/7 security operations centre,
                ISO recertification and an Integrated Management System harden
                what runs on top of it.
              </p>
              <p>
                Underneath sits an argument about sovereignty: that a country
                should host its own government data, on its own soil, on
                infrastructure it controls. Data centres are planned across the
                geopolitical zones, and connectivity now reaches from federal
                secretariats and Nnamdi Azikiwe International Airport to
                university hostels.
              </p>
            </div>

            <div className="rise">
              <p className="display text-[length:var(--step-h3)] leading-[1.3]">
                Twenty years old in 2026, Galaxy Backbone spent most of them out
                of sight. The strategy since 2024 has been to make the
                infrastructure invisible and the <em>services</em> obvious.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Action href="/recognition">How it has been received</Action>
                <Action
                  href="https://galaxybackbone.com.ng/"
                  variant="line"
                  external
                >
                  Galaxy Backbone
                </Action>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
