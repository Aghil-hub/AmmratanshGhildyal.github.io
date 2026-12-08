import abTesting from "@/assets/work/ab-testing-560.webp";
import segmentation480 from "@/assets/work/customer-segmentation-480.webp";
import segmentation960 from "@/assets/work/customer-segmentation-960.webp";
import demandForecasting from "@/assets/work/demand-forecasting-560.webp";
import gies480 from "@/assets/work/gies-dashboard-480.webp";
import gies960 from "@/assets/work/gies-dashboard-960.webp";
import lexiflow480 from "@/assets/work/lexiflow-480.webp";
import lexiflow850 from "@/assets/work/lexiflow-850.webp";
import purchasePropensity from "@/assets/work/purchase-propensity-560.webp";
import researchflow from "@/assets/work/researchflow-560.webp";
import spotify480 from "@/assets/work/spotify-barcelona-480.webp";
import spotify960 from "@/assets/work/spotify-barcelona-960.webp";

export const IMPACT = [
  { value: "23%", label: "YoY digital account growth" },
  { value: "88%", label: "less manual audit work" },
  { value: "32%", label: "fewer account freezes" },
  { value: "$14.3B", label: "balances targeted for retention" },
] as const;

export type CaseStudy = {
  tag: string;
  title: string;
  problem: string;
  result: string;
  tools: readonly string[];
  href: string;
  linkLabel: string;
  codeHref?: string;
  image: { small: string; large: string; largeWidth: number; alt: string };
};

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    tag: "AI product prototype",
    title: "LexiFlow",
    problem: "One workspace for legal & tax research and drafting",
    result: "Flags unsupported claims and formats citations as you write.",
    tools: ["Claude"],
    href: "https://claude.ai/public/artifacts/ebf83e64-754f-4691-ad1e-76fb030b43e2",
    linkLabel: "View prototype",
    image: {
      small: lexiflow480,
      large: lexiflow850,
      largeWidth: 850,
      alt: "LexiFlow drafting workspace showing a tax memo with suggested citations alongside",
    },
  },
  {
    tag: "Causal analysis",
    title: "Spotify × FC Barcelona",
    problem: "Did the Camp Nou rename pay off?",
    result: "Fans reacted negatively; market showed a positive CAR.",
    tools: ["RoBERTa", "OLS"],
    href: "https://github.com/Aghil-hub/spotify-barcelona-brand-impact",
    linkLabel: "GitHub",
    image: {
      small: spotify480,
      large: spotify960,
      largeWidth: 960,
      alt: "Bar chart of fan sentiment for the sponsorship deal versus the stadium rename",
    },
  },
  {
    tag: "ML",
    title: "Customer segmentation",
    problem: "Finding VIP and at-risk customers for ShopNow",
    result: "Campaigns target the right groups, not the whole list.",
    tools: ["K-Means", "RFM"],
    href: "https://github.com/Aghil-hub/Customer_Segmentation",
    linkLabel: "Read case",
    image: {
      small: segmentation480,
      large: segmentation960,
      largeWidth: 960,
      alt: "Bar charts comparing recency and frequency across four customer clusters",
    },
  },
  {
    tag: "BI",
    title: "Gies Sustainability Dashboard",
    problem: "UIUC's first SDG benchmarking view",
    result: "3rd place, 2026 case competition.",
    tools: ["Web dashboard"],
    href: "https://aghil-hub.github.io/SustainabilitySolutions.github.io/",
    linkLabel: "View dashboard",
    codeHref: "https://github.com/Aghil-hub/SustainabilitySolutions.github.io",
    image: {
      small: gies480,
      large: gies960,
      largeWidth: 960,
      alt: "Gies Sustainability Dashboard listing scores for each UN Sustainable Development Goal",
    },
  },
];

export const MORE_WORK = [
  {
    tag: "AI prototype",
    title: "ResearchFlow",
    href: "https://claude.ai/public/artifacts/baacf2c8-becf-4254-8749-ca491ba4ee12",
    image: researchflow,
    alt: "ResearchFlow workflow builder for a recurring tax filing",
  },
  {
    tag: "Time series",
    title: "Demand forecasting",
    href: "https://github.com/Aghil-hub/Daily-demand-forecasting-logistics",
    image: demandForecasting,
    alt: "Scatter plot of total orders against non-urgent orders",
  },
  {
    tag: "Classification",
    title: "Purchase propensity",
    href: "https://github.com/Aghil-hub/Purchase-propensity-model",
    image: purchasePropensity,
    alt: "Bar chart ranking models by total dollar value",
  },
  {
    tag: "Experimentation",
    title: "A/B testing dashboard",
    href: "https://public.tableau.com/views/ABTesting_17739812520550/Dashboard1",
    image: abTesting,
    alt: "Tableau dashboard comparing conversion and engagement for test and control groups",
  },
] as const;

export type Role = {
  id: string;
  dates: string;
  org: string;
  role: string;
  summary?: string;
  courses?: readonly string[];
  points: readonly string[];
  tools: readonly string[];
};

export const EXPERIENCE: readonly Role[] = [
  {
    id: "gies-online",
    dates: "Sep 2026 – Current",
    org: "Gies Online Programs, UIUC",
    role: "Graduate Mentor",
    summary: "Hourly grader and mentor for students in Gies online programs.",
    courses: ["Big data analytics in Finance", "Microeconomics for business"],
    points: [],
    tools: [],
  },
  {
    id: "uiuc",
    dates: "Aug 2025 – May 2026",
    org: "University of Illinois Urbana-Champaign",
    role: "MS in Business Analytics (STEM), completed",
    points: [
      "Led a practicum for a legal and tax research client: mapped how researchers search today, then built Claude prototypes of a research-and-drafting workspace and a workflow orchestrator.",
      "Third place, 2026 Sustainability Case Competition: benchmarked UIUC against peer schools on SDG indicators and designed an interactive dashboard for Gies leadership.",
    ],
    tools: ["Claude", "Prompt engineering", "Web dashboards"],
  },
  {
    id: "axis-bank",
    dates: "Oct 2022 – Jun 2025",
    org: "Axis Bank",
    role: "Senior Manager, Business Intelligence Unit · Digital Business & Transformation",
    points: [
      "Led the Digital Current Account analytics pod of 5 analysts, linking product, data engineering and reporting. The work contributed to 23% YoY growth in digital current accounts and an 85% rise in balances.",
      "Built an event-level onboarding funnel across 60+ events and several journey variants. It became the product team's core view for spotting drop-offs.",
      "Traced account freezes to the D2C channel and specific regions with segmentation and decision trees. The policy changes that followed cut the digital freeze rate by 32%.",
    ],
    tools: ["SQL", "Python", "PySpark", "SAS", "Jira"],
  },
  {
    id: "ey",
    dates: "Nov 2020 – Oct 2022",
    org: "Ernst & Young",
    role: "Senior Consultant, Business Consulting",
    points: [
      "Built campaign and customer-journey dashboards for a Fortune 500 bank, joining clickstream, campaign and account data into one funnel from impression to early spend.",
      "Led validation of 2.7M loan schedules for a large NBFC. Scenario-based SQL checks cut manual verification by about 88%.",
    ],
    tools: ["SQL", "GCP BigQuery", "Looker Studio", "Qlik Sense", "Excel VBA"],
  },
  {
    id: "mu-sigma",
    dates: "Aug 2017 – Nov 2020",
    org: "Mu Sigma",
    role: "Decision Scientist",
    points: [
      "Standardized KPIs across 9 distribution centers for a large retailer and automated the reporting, cutting manual effort by over 80%.",
      "Built Qlik Sense dashboards for a workers' compensation insurer. Text analytics on billing rules enabled controls estimated to save about $2M AUD a year.",
    ],
    tools: ["SQL", "Python", "R", "Qlik Sense", "Tableau"],
  },
];

export const ABOUT_PARAGRAPHS = [
  "A data-driven problem solver with 8 years of experience combining analytics, storytelling, and business acumen to drive smarter business decisions. I began my career in consulting and decision science, working with Fortune 500 clients across insurance, retail, and financial services. I then moved into banking, leading analytics for digital products and platforms at one of the largest private sector banks in India.",
  "I like getting into the details and figuring out how to make things better. Recently, I have been experimenting with GenAI and prototyping ideas to see how quickly I can turn a thought into something tangible. I completed my MS in Business Analytics at the University of Illinois Urbana-Champaign in May 2026.",
] as const;

export const SKILLS = [
  {
    group: "Product analytics",
    items: [
      "Funnel analytics",
      "A/B testing & experimentation",
      "Causal inference",
      "KPI & metrics design",
      "Customer analytics",
    ],
  },
  {
    group: "BI & visualization",
    items: ["Tableau", "Power BI", "Qlik Sense", "Looker Studio", "Excel (advanced)", "Dashboard design"],
  },
  {
    group: "Data",
    items: ["SQL", "Python", "R", "PySpark", "SAS", "GCP BigQuery", "ETL/ELT"],
  },
  {
    group: "Modeling & AI",
    items: [
      "Predictive modeling",
      "Segmentation",
      "Forecasting",
      "LLM prototyping (Claude)",
      "Prompt engineering",
    ],
  },
  {
    group: "Working with teams",
    items: [
      "Stakeholder management",
      "Executive data storytelling",
      "Agile sprint planning",
      "Team leadership",
    ],
  },
] as const;

export const RECOGNITION = [
  {
    title: "Beta Gamma Sigma",
    detail: "International honor society for business, recognizing high scholastic achievement.",
  },
  {
    title: "Third Place, 2026 Sustainability Case Competition",
    detail: "Center for Professional Responsibility in Business and Society, Gies College of Business.",
  },
  {
    title: "ANCHORS Elite & Supernova, Axis Bank",
    detail: "Two top-performer recognitions awarded by the MD & CEO (FY2023-24).",
  },
  {
    title: "EY “I am Exceptional” Award",
    detail: "For solving complex business problems and asking better questions (2022).",
  },
] as const;
