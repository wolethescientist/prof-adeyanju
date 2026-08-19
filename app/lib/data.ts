/* Facts and sources: see KNOWLEDGE.md. Every claim here traces to a
   public source listed there — nothing is estimated or rounded up. */

/* The two universities he is most closely identified with — alma mater
   and the faculty he still holds a chair in. Surfaced on the home page. */
export const schools = [
  {
    abbr: "LAUTECH",
    name: "Ladoke Akintola University of Technology",
    place: "Ogbomoso, Oyo State",
    role: "B.Tech. Computer Engineering, First Class Honours — 1999–2004",
    href: "https://www.lautech.edu.ng/",
  },
  {
    abbr: "FUOYE",
    name: "Federal University Oye-Ekiti",
    place: "Oye-Ekiti, Ekiti State",
    role: "Professor of Computer Engineering; pioneer Director of Quality Assurance",
    href: "https://fuoye.edu.ng/members/ibrahim-adeyanju/",
  },
] as const;

export const timeline = [
  {
    period: "1999 — 2004",
    title: "B.Tech. Computer Engineering, First Class Honours",
    org: "Ladoke Akintola University of Technology (LAUTECH), Ogbomoso",
    href: "https://www.lautech.edu.ng/",
    detail:
      "Graduated top of his class, earning the Stephen Awokoya Scholarship for Science Education and a PTDF scholarship along the way.",
  },
  {
    period: "2006 — 2011",
    title: "M.Sc. Computing Information Engineering · Ph.D. Computing",
    org: "Robert Gordon University, Aberdeen, United Kingdom",
    href: "https://www.rgu.ac.uk/",
    detail:
      "Doctoral research in artificial intelligence, machine learning and natural language processing, backed by the UK ORSAS award — followed by an EPSRC-sponsored postdoctoral fellowship in information retrieval.",
  },
  {
    period: "2012 — 2023",
    title: "Professor of Computer Engineering (Intelligent Systems)",
    org: "Federal University Oye-Ekiti (FUOYE)",
    href: "https://fuoye.edu.ng/members/ibrahim-adeyanju/",
    detail:
      "Rose to full Professor and served as FUOYE’s pioneer Director of Quality Assurance, shaping the university’s academic standards from the ground up.",
  },
  {
    period: "2014",
    title: "MIT Empowering the Teachers Fellow",
    org: "Massachusetts Institute of Technology, Cambridge, USA",
    href: "https://mitettfellows.org/fellow/prof-ibrahim-adeyanju/",
    detail:
      "Selected for the MIT-ETT fellowship, which prepares African engineering faculty to graduate students with world-class problem-solving capabilities.",
  },
  {
    period: "April 2023",
    title: "Executive Director, Digital Exploration & Technical Services",
    org: "Galaxy Backbone Limited, Abuja",
    href: "https://galaxybackbone.com.ng/",
    detail:
      "Joined Nigeria’s federal digital infrastructure company, leading technical services and digital exploration.",
  },
  {
    period: "February 2024 — present",
    title: "Managing Director / Chief Executive Officer",
    org: "Galaxy Backbone Limited",
    href: "https://galaxybackbone.com.ng/management/professor-ibrahim-adepoju-adeyanju-managing-director-chief-executive-officer/",
    detail:
      "Appointed by President Bola Ahmed Tinubu to lead Nigeria’s digital backbone — the ICT and shared-services provider to the entire federal government.",
  },
] as const;

export const initiatives = [
  {
    title: "1Government Cloud",
    detail:
      "Optimised and expanded Nigeria’s sovereign government cloud, hosting critical systems for ministries, departments and agencies while advancing national data sovereignty.",
  },
  {
    title: "GovMail",
    detail:
      "A locally-developed secure email platform, now the working inbox for federal government professionals across the civil service.",
  },
  {
    title: "Project 774",
    detail:
      "Extending broadband to underserved Local Government Areas — nine connected so far, on the road to all 774.",
  },
  {
    title: "Fibre-to-Hostel",
    detail:
      "Campus connectivity delivered at the University of Lagos, University of Abuja and University of Jos, bringing students onto the national backbone.",
  },
  {
    title: "Cybersecurity & SOC",
    detail:
      "National cyber resilience strengthened with 24/7 security monitoring, ISO recertification and an Integrated Management System.",
  },
  {
    title: "IDTS 2023 — 2028",
    detail:
      "The Integrated Digital Transformation Strategy and a Government-as-a-Platform framework, with partnerships including WIOCC to deepen the national fibre backbone.",
  },
] as const;

export const research = [
  {
    area: "Artificial Intelligence & Machine Learning",
    detail:
      "Intelligent systems, pattern recognition and applied machine learning classifiers.",
  },
  {
    area: "Natural Language Processing",
    detail:
      "Local language technology, including a database corpus for Yoruba handwriting and Yoruba character recognition.",
  },
  {
    area: "Information Retrieval",
    detail:
      "EPSRC-sponsored postdoctoral research at Robert Gordon University on textual case-based reasoning and retrieval systems.",
  },
  {
    area: "Embedded & Microprocessor Systems",
    detail:
      "Applied research in microprocessor control and embedded systems for real-world engineering problems.",
  },
] as const;

export const education = [
  {
    years: "1999 — 2004",
    degree: "B.Tech. Computer Engineering, First Class Honours",
    school: "LAUTECH, Ogbomoso, Nigeria",
    href: "https://www.lautech.edu.ng/",
  },
  {
    years: "2006 — 2007",
    degree: "M.Sc. Computing Information Engineering",
    school: "Robert Gordon University, Aberdeen, UK",
    href: "https://www.rgu.ac.uk/",
  },
  {
    years: "2007 — 2011",
    degree: "Ph.D. Computing — AI, Machine Learning & NLP",
    school: "Robert Gordon University, Aberdeen, UK",
    href: "https://www.rgu.ac.uk/",
  },
  {
    years: "2011 — 2012",
    degree: "EPSRC-sponsored Postdoctoral Research, Information Retrieval",
    school: "Robert Gordon University, Aberdeen, UK",
    href: "https://www.rgu.ac.uk/",
  },
  {
    years: "2014",
    degree: "Empowering the Teachers (ETT) Fellowship",
    school: "Massachusetts Institute of Technology, USA",
    href: "https://mitettfellows.org/fellow/prof-ibrahim-adeyanju/",
  },
] as const;

export const honours = [
  "Appointed MD/CEO of Galaxy Backbone by President Bola Ahmed Tinubu (2024)",
  "Named among the Top 100 leading personalities in Nigeria’s telecoms industry",
  "Blueprint Newspapers Enhanced Digital Infrastructure Award (2025)",
  "MIT Empowering the Teachers (MIT-ETT) Fellowship",
  "UK Overseas Research Students Award Scheme (ORSAS)",
  "Petroleum Technology Development Fund (PTDF) Scholarship",
  "Stephen Awokoya Scholarship for Science Education",
  "Fellow, Nigerian Young Academy (NYA)",
  "Registered Engineer, COREN",
] as const;

export const gbbAwards = [
  { award: "NET5.5G Pioneer Award", year: "2025" },
  { award: "Inaugural Artificial Intelligence Award", year: "2025" },
  {
    award:
      "Best IT Service Provider Company of the Year — International Standard Excellence Awards",
    year: "2025",
  },
  { award: "1st Overall, Federal Government Website Performance Scorecard", year: "2025" },
  { award: "BPSR Website Performance Award", year: "2025" },
  { award: "Nigeria @ 65 Independence Kitty — Overall Winner", year: "2025" },
] as const;

export const press = [
  {
    outlet: "BusinessDay",
    title: "Galaxy Backbone at 20: the quiet architecture of Nigeria’s digital future",
    href: "https://businessday.ng/top-stories/article/galaxy-backbone-at-20-the-quiet-architecture-of-nigerias-digital-future/",
  },
  {
    outlet: "TechEconomy",
    title: "Inside Galaxy Backbone: two years of purposeful leadership under Ibrahim Adeyanju",
    href: "https://techeconomy.ng/two-years-of-purposeful-leadership-under-ibrahim-adeyanju/",
  },
  {
    outlet: "Vanguard",
    title: "Galaxy Backbone to unlock digital economy opportunities across Nigeria — Adeyanju",
    href: "https://www.vanguardngr.com/2026/06/galaxy-backbone-to-unlock-digital-economy-opportunities-across-nigeria-adeyanju/",
  },
  {
    outlet: "TechAfrica News",
    title:
      "Two-year review: Galaxy Backbone advances cloud, cybersecurity and public sector digital services",
    href: "https://techafricanews.com/2026/02/25/two-year-review-galaxy-backbone-advances-cloud-cybersecurity-and-public-sector-digital-services/",
  },
] as const;

export const atAGlance = [
  ["Current role", "MD/CEO, Galaxy Backbone Limited (since February 2024)"],
  ["Academic post", "Professor of Computer Engineering, FUOYE"],
  ["Doctorate", "PhD Computing, Robert Gordon University, Aberdeen"],
  ["Specialisation", "Artificial intelligence, machine learning and NLP"],
  ["Fellowship", "MIT Empowering the Teachers, 2014"],
  ["Chartered", "COREN-registered Computer Engineer"],
] as const;
