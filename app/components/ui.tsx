import Link from "next/link";
import { cn } from "@/lib/utils";

/* A hairline that draws itself in as it enters the viewport. The whole
   layout is built on these rather than cards — it is the structure. */
export function Rule({ className }: { className?: string }) {
  return (
    <hr
      className={cn("rule-draw h-px border-0 bg-[var(--rule)]", className)}
      aria-hidden="true"
    />
  );
}

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={cn("eyebrow", className)}>{children}</p>;
}

export function SectionHead({
  index,
  eyebrow,
  title,
  intro,
  aside,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  aside?: React.ReactNode;
}) {
  return (
    <div className="rise">
      <div className="flex items-baseline gap-4">
        {index && (
          <span className="label tabular-nums text-[var(--primary)]/60">{index}</span>
        )}
        <Eyebrow>{eyebrow}</Eyebrow>
      </div>
      <Rule className="mt-4" />
      <div className="mt-7 grid gap-x-12 gap-y-6 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:items-end">
        <h2 className="display text-[length:var(--step-h2)]">{title}</h2>
        {intro && <p className="lead max-w-prose md:pb-1">{intro}</p>}
        {aside}
      </div>
    </div>
  );
}

/* Page mastheads: eyebrow, oversized serif title, standfirst.
   Deliberately shares nothing with the home hero so pages don't
   feel stamped from one mould. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  meta,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  meta?: readonly string[];
}) {
  return (
    <header className="border-b border-[var(--rule)] bg-[var(--card)]">
      <div className="mx-auto w-full max-w-6xl px-5 pt-12 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
        <div className="enter">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>
        <h1 className="display enter d1 mt-5 max-w-4xl text-[length:var(--step-h1)]">
          {title}
        </h1>
        {intro && (
          <p className="lead enter d2 mt-6 max-w-2xl">{intro}</p>
        )}
        {meta && (
          <ul className="enter d3 mt-9 flex flex-wrap gap-x-6 gap-y-2">
            {meta.map((m) => (
              <li key={m} className="label">
                {m}
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}

/* One button style for the whole site. Filled = primary action,
   hairline = everything else. */
const base =
  "group inline-flex min-h-11 items-center gap-2.5 px-5 text-[0.8125rem] font-medium tracking-[0.01em] transition-colors duration-200";

export function Action({
  href,
  children,
  variant = "solid",
  external,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "line";
  external?: boolean;
  className?: string;
}) {
  const styles =
    variant === "solid"
      ? "bg-[var(--ink)] text-[var(--primary-foreground)] hover:bg-[var(--primary)]"
      : "border border-[var(--rule)] text-[var(--foreground)] hover:border-[var(--ink)] hover:bg-[var(--card)]";

  const inner = (
    <>
      {children}
      <Arrow external={external} />
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(base, styles, className)}
      >
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, styles, className)}>
      {inner}
    </Link>
  );
}

export function Arrow({ external }: { external?: boolean }) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="square"
      className={cn(
        "size-3.5 shrink-0 transition-transform duration-300 ease-out",
        external
          ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          : "group-hover:translate-x-1"
      )}
      aria-hidden="true"
    >
      {external ? (
        <path d="M4.5 11.5 11.5 4.5M5.5 4.5h6v6" />
      ) : (
        <path d="M1.5 8h13M9.5 3l5 5-5 5" />
      )}
    </svg>
  );
}
