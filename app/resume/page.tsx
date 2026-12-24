"use client";

import Link from "next/link";
import { profile } from "@/data/profile";
import { resumeUrl } from "@/lib/resume";
import { CampfireThemeToggle } from "@/components/WinterControlIcons";

const SKILL_GROUPS = [
  {
    label: "Data Engineering & ETL",
    items:
      "Azure Data Factory (ADF), SSIS, dbt, ETL/ELT Pipelines, Data Integration, Data Modeling (Star Schema, SCD Type 2, Medallion: Bronze/Silver/Gold), Data Lineage, Data Quality Testing",
  },
  {
    label: "Databases & SQL",
    items:
      "SQL Server (T-SQL), Google BigQuery, IBM Db2, PostgreSQL, DuckDB, Firestore, SQLAlchemy, Query Optimization, Index Tuning, DBeaver",
  },
  {
    label: "Cloud & DevOps",
    items:
      "Microsoft Azure, Google Cloud (BigQuery, Cloud Run), Azure Blob Storage, ADLS Gen2, Azure DevOps, CI/CD, GitHub Actions, Git, GitHub",
  },
  {
    label: "BI & Business Systems",
    items: "Power BI (DAX), Tableau, IBM Cognos, Self-Service Dashboards, Excel, Salesforce CRM, QuickBooks, Jira",
  },
  {
    label: "Programming & Analytics",
    items:
      "Python (Pandas, NumPy), SQL, PySpark, FastAPI, JavaScript, TypeScript, React, HTML/CSS, Node.js, Playwright, Automated Testing, EDA, Machine Learning",
  },
  {
    label: "Generative AI & Automation",
    items:
      "Generative AI / LLM APIs (Google Gemini, Azure OpenAI), AI Agents, Prompt Engineering, Prompt Evaluation, JSON Schema, Voice Synthesis (IndicF5, Cloud TTS), Airtable, Make.com",
  },
];

const RESUME_EXPERIENCE = [
  {
    role: "Career Break and Bereavement",
    company: "",
    meta: "Oct 2025 to Aug 2026",
    bullets: [
      "Completed data science and analytics certifications (BCG X, Deloitte, HP LIFE) and built public data, AI, and web projects including Universal Health, Canadian Grocery Price Analytics, LoonieList, Kinwise, and Bandhu.",
    ],
  },
  {
    role: "Data Analyst & AI Generalist (Internship)",
    company: "Interact Health PRO",
    meta: "Winnipeg, MB (Remote) · May 2025 to Sep 2025",
    bullets: [
      "Engineered 5 automated data and communication pipelines integrating generative AI APIs, Airtable, and Make.com, reducing manual campaign operational overhead by 60%.",
      "Developed domain-specific AI agents with structured JSON schemas and prompt evaluation frameworks, increasing user engagement rates by 25%.",
      "Built rapid-iteration proof-of-concept analytical workflows that reduced stakeholder time-to-insight for healthcare pilot projects by 30%.",
      "Collaborated with cross-functional product teams to establish automated reporting pipelines and monitor AI workflow accuracy.",
    ],
  },
  {
    role: "Integration and Data Analyst",
    company: "Parian Logistics Inc.",
    meta: "Winnipeg, MB (Hybrid) · Oct 2024 to Apr 2025",
    bullets: [
      "Developed and tuned mission-critical SSIS ETL packages for scheduled data transfers across logistics systems, eliminating pipeline run failures and data loss.",
      "Designed optimized IBM Db2 views and complex SQL transformation queries; extracted and staged structured data in Azure Storage (ADLS Gen2) for enterprise analytics.",
      "Mapped and documented end-to-end data lineage across IBM Cognos reporting layers, ensuring strict traceability for audits and operational compliance.",
      "Built self-serve reporting and analytical dashboards, validating query performance to support rapid decision-making across warehouse operations.",
    ],
  },
  {
    role: "Volunteer Data Engineer",
    company: "Volunteer Engagement (Non-Profit)",
    meta: "Remote · Sep 2023 to Sep 2024",
    bullets: [
      "Automated donor data ingestion and transformation workflows using Azure Data Factory, improving record-tracking accuracy and reporting efficiency.",
      "Built reproducible ETL pipelines and Power BI reports that let non-profit leadership analyze donor engagement trends without manual data extraction.",
      "Documented data integration standards and data hygiene procedures, adopted across a distributed team of volunteer analysts.",
    ],
  },
  {
    role: "Data Engineer",
    company: "Flight Centre Travel Group",
    meta: "Toronto, ON (Remote) · Jan 2023 to Aug 2023",
    bullets: [
      "Architected end-to-end Azure Data Factory (ADF) pipelines ingesting Salesforce CRM transactional data into Azure Blob Storage for centralized business intelligence.",
      "Engineered high-throughput SSIS ETL workflows, profiling and optimizing SQL queries on large datasets to improve batch execution speed by 25%.",
      "Partnered with cloud DevOps engineers to ensure pipeline observability, monitor CI/CD deployments in Azure DevOps, and optimize Azure compute costs.",
    ],
  },
  {
    role: "Application Support Analyst",
    company: "Sitel Group",
    meta: "Toronto, ON (Remote) · Jun 2022 to Dec 2022",
    bullets: [
      "Diagnosed and resolved QuickBooks invoicing issues, achieving a 95% first-contact resolution rate.",
      "Coordinated system-level fixes and patches with engineering teams, reducing recurring escalations by 30%.",
      "Authored troubleshooting guides that cut new-agent ramp-up time by 20%.",
    ],
  },
  {
    role: "System & Database Engineer",
    company: "Shanta Software Solutions Pvt. Ltd.",
    meta: "Hyderabad, India (Hybrid) · Mar 2019 to May 2020",
    bullets: [
      "Implemented enterprise software solutions and database integrations aligned with client specifications, authoring system architecture diagrams and schemas.",
      "Conducted unit and integration testing; resolved query and application bottlenecks through code profiling and database index tuning.",
    ],
  },
];

const RESUME_PROJECTS = [
  {
    name: "Universal Health: World Health Access Dashboard",
    stack: "Python, dbt, DuckDB, SQL, GitHub Actions",
    link: { label: "health.itsdivyasree.com", href: "https://health.itsdivyasree.com" },
    bullets: [
      "Built an end-to-end pipeline on WHO Global Health Observatory and World Bank APIs covering 199 countries, with Python ingestion (with retries) into a bronze layer.",
      "Modeled data with dbt and DuckDB into silver and gold layers with a BI-ready star schema; added 18 automated data tests, including checks of published headlines against API data.",
      "Published an accessible live dashboard with a country explorer on GitHub Pages, refreshed monthly by a GitHub Action.",
    ],
  },
  {
    name: "Canadian Grocery Price Analytics",
    stack: "Python, BigQuery, dbt, Power BI, GitHub Actions",
    bullets: [
      "Built a monthly ELT pipeline loading Statistics Canada retail-price and CPI tables into BigQuery, with retries and checksum validation.",
      "Modelled a star schema (4 dimensions, 2 facts) and 5 reporting marts in dbt, guarded by 53 data-quality tests (grain, relationships, ranges, freshness, anomaly checks).",
      "Delivered a Power BI report with DAX measures comparing a 24-item basket across 10 provinces and against official food inflation.",
    ],
  },
  {
    name: "LoonieList: Grocery Price Comparison App",
    stack: "Python, FastAPI, SQLAlchemy, React, TypeScript",
    bullets: [
      "Built a full-stack app that calculates the true cost of everyday items across 8 Canadian stores: provincial tax, delivery, memberships and loyalty points.",
      "Designed an SCD Type 2 price-history model with integer-cent money handling, plus a \"fake deal\" detector that checks each sale against the store's own price history.",
      "Integrated open data (Statistics Canada, OpenStreetMap, GeoNames, Open Food Facts); wrote 270+ automated tests; built a robots.txt-aware price collector.",
    ],
  },
  {
    name: "Kinwise: Plain-Language Health Guide",
    stack: "JavaScript, HTML, CSS, Node.js, Playwright",
    bullets: [
      "Built a browser-only tool that helps patients and families understand medical reports across the UK, Canada, the US, and India, with no backend so no personal data leaves the device.",
      "Developed a parser that extracts lab values from unstructured report text and normalizes units, formats, and reference ranges across countries, handling negations and qualifiers.",
      "Implemented published clinical scores (MELD-Na, MELD 3.0, Child-Pugh, FIB-4, CKD-EPI 2021), each validated against its source.",
    ],
  },
  {
    name: "Bandhu: Universal Voice Persona & Autonomous Agent Platform",
    stack: "Python, Google Gemini, FastAPI, IndicF5, Firestore, Cloud Run",
    bullets: [
      "Architected an autonomous multi-agent platform for personalized voice preservation and proactive care, deploying containerized microservices to Google Cloud Run.",
      "Engineered an automated chat ingestion pipeline parsing WhatsApp exports (.txt), leveraging Gemini to extract lexical patterns, regional dialect nuances, and relationship context into structured PersonaProfiles.",
      "Integrated zero-shot neural voice cloning (IndicF5) with low-latency Google Cloud TTS fallback for real-time conversational audio, paired with Gemini function calling, Firestore session memory, and scheduled proactive check-ins.",
    ],
  },
];

const RESUME_EDUCATION = [
  {
    title: "Post-Graduate Diploma, Data Analytics for Business",
    place: "St. Clair College · Ontario, Canada",
    period: "Sep 2020 to May 2022",
  },
  {
    title: "Bachelor of Engineering (B.E.), Electronics and Communication Engineering",
    place: "Kakatiya Institute of Technology & Science · Warangal, India",
    period: "Aug 2015 to May 2019",
  },
];

const RESUME_CERTIFICATIONS = [
  "Data Science Job Simulation · BCG X (Nov 2026)",
  "Data Analytics Job Simulation · Deloitte Australia (Nov 2026)",
  "Strategic Planning in the AI Age · HP LIFE (Nov 2026)",
  "Data Science & Analytics · HP LIFE (Nov 2026)",
  "Data Science Lab · WorldQuant University",
];

export default function ResumePage() {
  return (
    <div className="min-h-screen w-full py-8 sm:py-12 px-4 sm:px-8">
      {/* Top Action Bar (hidden when printing) */}
      <div className="print:hidden relative z-30 mx-auto max-w-3xl mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link href="/" className="arrow-link text-sm font-semibold">
          <span className="arr arr-l">←</span> Back to portfolio
        </Link>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-sm">
          <a href={resumeUrl} download className="arrow-link arrow-link-accent font-semibold">
            Download PDF <span className="arr arr-d">↓</span>
          </a>
          <CampfireThemeToggle compact />
        </div>
      </div>

      {/* Crisp Paper-Like Resume Sheet (Clean Bold Sans-Serif Matching Downloadable PDF) */}
      <article className="resume-sheet storybook-card relative z-10 mx-auto max-w-3xl rounded-3xl p-6 sm:p-10 space-y-7 font-sans">
        <header className="border-b-2 s-border pb-5 text-center space-y-1.5">
          <h1 className="text-2xl sm:text-4xl font-bold uppercase tracking-wide s-accent">{profile.name}</h1>
          <p className="text-sm sm:text-base font-bold">Data Engineer | Data Analyst | BI Developer</p>
          <p className="text-xs sm:text-sm s-muted flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
            <span>Winnipeg, MB, Canada</span>
            <span className="hidden sm:inline">|</span>
            <a href={`mailto:${profile.email}`} className="underline underline-offset-2 hover:s-accent">
              {profile.email}
            </a>
            <span className="hidden sm:inline">|</span>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:s-accent">
              linkedin.com/in/dsv8
            </a>
          </p>
        </header>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider s-accent border-b s-border pb-1">
            Professional Summary
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed s-muted">
            Data Engineer and Data Analyst with 4+ years of experience building and tuning ETL pipelines and delivering
            business intelligence across Azure, SQL Server, Python, and BI tools. Skilled in Azure Data Factory, SSIS,
            T-SQL, IBM Db2, BigQuery, dbt, and DuckDB for data integration and modeling, and in Power BI, Tableau, and
            IBM Cognos for reporting and dashboards. Proven record of eliminating pipeline failures, cutting batch run
            times by 25%, documenting data lineage for audit compliance, and automating workflows to reduce manual effort
            by 60%.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider s-accent border-b s-border pb-1">
            Technical Skills
          </h2>
          <div className="space-y-2 text-sm leading-relaxed">
            {SKILL_GROUPS.map((g) => (
              <p key={g.label} className="s-muted">
                <strong className="font-bold text-[var(--snow-ink)]">{g.label}:</strong> {g.items}
              </p>
            ))}
          </div>
        </section>

        <section className="space-y-5">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider s-accent border-b s-border pb-1">
            Professional Experience
          </h2>
          <div className="space-y-5">
            {RESUME_EXPERIENCE.map((item) => (
              <div key={`${item.role}-${item.meta}`} className="space-y-1.5">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5">
                  <h3 className="text-sm sm:text-base font-bold">
                    {item.role}
                    {item.company ? <span className="font-medium italic s-muted"> · {item.company}</span> : null}
                  </h3>
                  <span className="text-xs font-semibold s-muted shrink-0">{item.meta}</span>
                </div>
                {item.bullets.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed s-muted">
                    {item.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider s-accent border-b s-border pb-1">
            Projects
          </h2>
          <div className="space-y-4">
            {RESUME_PROJECTS.map((proj) => (
              <div key={proj.name} className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm sm:text-base font-bold">{proj.name}</h3>
                  {proj.link && (
                    <a
                      href={proj.link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="arrow-link arrow-link-accent text-xs font-semibold"
                    >
                      {proj.link.label} <span className="arr arr-ne">↗</span>
                    </a>
                  )}
                </div>
                <p className="text-xs font-medium s-muted">{proj.stack}</p>
                <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed s-muted">
                  {proj.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider s-accent border-b s-border pb-1">
            Education
          </h2>
          <div className="space-y-2.5">
            {RESUME_EDUCATION.map((ed) => (
              <div key={ed.title} className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 text-sm">
                <div>
                  <span className="font-bold">{ed.title}</span>
                  <span className="s-muted"> · {ed.place}</span>
                </div>
                <span className="text-xs font-semibold s-muted shrink-0">{ed.period}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="space-y-2.5">
          <h2 className="text-sm sm:text-base font-bold uppercase tracking-wider s-accent border-b s-border pb-1">
            Certifications
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-sm leading-relaxed s-muted">
            {RESUME_CERTIFICATIONS.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>
      </article>
    </div>
  );
}
