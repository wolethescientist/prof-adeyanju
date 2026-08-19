"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/about", label: "About" },
  { href: "/journey", label: "Journey" },
  { href: "/impact", label: "Impact" },
  { href: "/research", label: "Research" },
  { href: "/recognition", label: "Recognition" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--rule)] bg-[var(--paper)]/92 backdrop-blur-md">
      {/* Read-progress hairline — driven entirely by the CSS scroll
          timeline, so there is no scroll listener anywhere on the site. */}
      <div
        className="scroll-progress absolute inset-x-0 bottom-[-1px] h-px bg-[var(--primary)]"
        aria-hidden="true"
      />

      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8 sm:py-4"
      >
        <Link
          href="/"
          className="font-[family-name:var(--font-newsreader)] text-[1.0625rem] leading-none tracking-[-0.01em] sm:text-lg"
        >
          I.&thinsp;A. Adeyanju
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname === l.href;
            return (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "label transition-colors duration-200 hover:text-[var(--ink)]",
                    active && "text-[var(--ink)]"
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      "mt-1 block h-px origin-left scale-x-0 bg-[var(--ink)] transition-transform duration-300 ease-out",
                      active && "scale-x-100"
                    )}
                    aria-hidden="true"
                  />
                </Link>
              </li>
            );
          })}
          <li>
            <Link
              href="/#contact"
              className="label inline-flex min-h-9 items-center border border-[var(--rule)] px-4 transition-colors duration-200 hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              Contact
            </Link>
          </li>
        </ul>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="label -mr-2 inline-flex min-h-11 min-w-11 items-center justify-end gap-2.5 md:hidden"
        >
          {open ? "Close" : "Menu"}
          <span className="flex w-4 flex-col gap-[3px]" aria-hidden="true">
            <span
              className={cn(
                "h-px w-full bg-current transition-transform duration-300 ease-out",
                open && "translate-y-[2px] rotate-45"
              )}
            />
            <span
              className={cn(
                "h-px w-full bg-current transition-transform duration-300 ease-out",
                open && "-translate-y-[2px] -rotate-45"
              )}
            />
          </span>
        </button>
      </nav>

      {/* Mobile sheet: full height, oversized targets, serif numerals */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 min-h-[calc(100dvh-4.5rem)] max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain bg-[var(--paper)] px-5 pt-2 pb-10 md:hidden"
      >
        <ul>
          {[...links, { href: "/#contact", label: "Contact" }].map((l, i) => (
            <li key={l.href} className="border-b border-[var(--rule)]">
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-5 py-5"
              >
                <span className="label tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="display text-[2rem]">{l.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="lead mt-8 text-sm">
          Professor of Computer Engineering · MD/CEO, Galaxy Backbone Limited
        </p>
      </div>
    </header>
  );
}
