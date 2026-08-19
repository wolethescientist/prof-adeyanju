import { Arrow } from "./ui";

const elsewhere = [
  {
    label: "LinkedIn",
    detail: "Professional profile",
    href: "https://www.linkedin.com/in/ibrahim-adeyanju-phd-6a5b7816/",
  },
  {
    label: "Google Scholar",
    detail: "Publications and citations",
    href: "https://scholar.google.com/citations?user=Z97RmFAAAAAJ",
  },
  {
    label: "Galaxy Backbone",
    detail: "Office of the Managing Director",
    href: "https://galaxybackbone.com.ng/management/professor-ibrahim-adepoju-adeyanju-managing-director-chief-executive-officer/",
  },
  {
    label: "FUOYE",
    detail: "Faculty page, Computer Engineering",
    href: "https://fuoye.edu.ng/members/ibrahim-adeyanju/",
  },
];

export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[var(--ink)] text-[var(--primary-foreground)]"
    >
      <div className="mx-auto w-full max-w-6xl px-5 pt-20 pb-10 sm:px-8 sm:pt-28 sm:pb-12">
        <p className="label label-invert">Get in touch</p>

        <h2 className="display mt-6 max-w-3xl text-[length:var(--step-h1)]">
          Speaking, partnership and <em>media</em> enquiries
        </h2>

        <p className="mt-6 max-w-xl text-[var(--primary-foreground)]/70">
          Correspondence reaches the Office of the Managing Director through
          Galaxy Backbone Limited, Abuja.
        </p>

        <ul className="mt-14 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {elsewhere.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start justify-between gap-4 bg-[var(--ink)] p-5 transition-colors duration-200 hover:bg-white/[0.06]"
              >
                <span>
                  <span className="block text-[0.9375rem]">{l.label}</span>
                  <span className="mt-1 block text-xs text-[var(--primary-foreground)]/55">
                    {l.detail}
                  </span>
                </span>
                <Arrow external />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/12 pt-8 text-xs text-[var(--primary-foreground)]/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Ibrahim Adepoju Adeyanju
          </p>
          <p>
            MD/CEO, Galaxy Backbone Limited · Federal Ministry of
            Communications, Innovation &amp; Digital Economy
          </p>
        </div>
      </div>
    </footer>
  );
}
