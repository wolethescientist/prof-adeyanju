import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Newsreader } from "next/font/google";
import Footer from "./components/Footer";
import Nav from "./components/Nav";
import "./globals.css";

/* Static instances, not variable fonts. The display face is only ever
   used at 400 in roman and italic, and the variable cuts cost ~270KB
   against ~85KB for the two statics — the single biggest weight on the
   page, and most of it would have been unused axis data. */
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-instrument-sans",
});

const SITE = "https://prof-adeyanju.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Prof. Ibrahim Adepoju Adeyanju — MD/CEO, Galaxy Backbone Limited",
    template: "%s — Prof. Ibrahim Adepoju Adeyanju",
  },
  description:
    "Professor of Computer Engineering and AI researcher, Managing Director/CEO of Galaxy Backbone Limited — the company that runs the Federal Government of Nigeria’s digital infrastructure.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    siteName: "Prof. Ibrahim Adepoju Adeyanju",
    title: "Prof. Ibrahim Adepoju Adeyanju",
    description:
      "Professor of Intelligent Systems · MD/CEO, Galaxy Backbone Limited.",
    url: SITE,
    images: [{ url: "/images/adeyanju-portrait.jpg", width: 1600, height: 2000 }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f2f0ea",
  colorScheme: "light",
};

/* Structured data — a real Person record so search engines and AI
   answers attribute the roles and institutions correctly. */
const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Ibrahim Adepoju Adeyanju",
  honorificPrefix: "Prof.",
  jobTitle: "Managing Director / Chief Executive Officer",
  worksFor: {
    "@type": "Organization",
    name: "Galaxy Backbone Limited",
    url: "https://galaxybackbone.com.ng/",
  },
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "Ladoke Akintola University of Technology",
      url: "https://www.lautech.edu.ng/",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Robert Gordon University",
      url: "https://www.rgu.ac.uk/",
    },
  ],
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Federal University Oye-Ekiti",
    url: "https://fuoye.edu.ng/",
  },
  nationality: "Nigerian",
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Natural Language Processing",
    "Information Retrieval",
    "Digital Infrastructure",
  ],
  image: `${SITE}/images/adeyanju-portrait.jpg`,
  url: SITE,
  sameAs: [
    "https://www.linkedin.com/in/ibrahim-adeyanju-phd-6a5b7816/",
    "https://scholar.google.com/citations?user=Z97RmFAAAAAJ",
    "https://fuoye.edu.ng/members/ibrahim-adeyanju/",
    "https://mitettfellows.org/fellow/prof-ibrahim-adeyanju/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-NG"
      className={`${newsreader.variable} ${instrumentSans.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-sm focus:text-[var(--primary-foreground)]"
        >
          Skip to content
        </a>
        <Nav />
        <main id="main" className="grow">
          {children}
        </main>
        <Footer />
        <script
          type="application/ld+json"
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
      </body>
    </html>
  );
}
