// Single source of truth for all site content. Edit here, not in components.

export const profile = {
  name: "Divyasree Vemula",
  title: "Data Engineer & Data Analyst",
  location: "Winnipeg, MB, Canada",
  email: "vemuladivya212@gmail.com",
  linkedin: "https://www.linkedin.com/in/dsv8",
  github: "https://github.com/divyasreevemula8",
  // the main address (used for search engines and link previews). The domain is registered at
  // Cloudflare and served by Vercel; the github.io copy points Google here as the original.
  siteUrl: "https://www.itsdivyasree.com/",
  // paste the code from Google Search Console's "HTML tag" verification here (just the content="…" value)
  googleVerification: "gYFv9nYhrVGHDaMGJN7H-O-jpH2ac_l_MjneQx1nQ-k",
  promises: ["pipelines built", "messy data cleaned", "dashboards shipped"],
  // drop your photo at public/me.jpg (square works best); a doodle placeholder shows until it exists
  photo: "/me.jpg",
  summary:
    "Data Engineer and Data Analyst with 4+ years across Azure, SQL Server, Python and BI tools: I turn scattered business data into reliable pipelines and dashboards that people actually use to make decisions.",
  about: [
    "I work on both ends of the data lifecycle: building and tuning ETL pipelines in Azure Data Factory and SSIS, and turning the results into reporting in Power BI, Tableau and IBM Cognos.",
    "I understand where the data comes from, clean and model it properly, and present it so the business can act on it.",
  ],
};

// About section = the result of `SELECT * FROM divyasree;`. Rows with an empty value are hidden.
export const aboutFacts: { col: string; type: string; value: string }[] = [
  { col: "name", type: "varchar", value: "Divyasree Vemula" },
  { col: "role", type: "varchar", value: "Data Engineer & Data Analyst" },
  { col: "based_in", type: "varchar", value: "Winnipeg, MB, Canada" },
  { col: "years_in_data", type: "int", value: "4+" },
  { col: "go_to_stack", type: "text[]", value: "ADF · SSIS · SQL Server · Python · dbt · Power BI · Tableau" },
  { col: "superpower", type: "varchar", value: "messy data → clean, trusted tables" },
  { col: "pg_diploma", type: "varchar", value: "Data Analytics for Business (St. Clair College) · GPA 4.0/4.0" },
  { col: "degree", type: "varchar", value: "B.E. Electronics & Communication (KITS, India) · CGPA 8.0/10" },
  { col: "learning_now", type: "varchar", value: "Data Science Lab (WorldQuant University)" },
  { col: "certs", type: "text[]", value: "BCG X Data Science · Deloitte Data Analytics · HP LIFE Data Science & Analytics" },
  { col: "open_to", type: "varchar", value: "Data Engineer · Data Analyst · BI Developer (remote / hybrid)" },
  // edit me: fill these in and they appear on the site
  { col: "fuel", type: "varchar", value: "" }, // e.g. "chai"
  { col: "hobby", type: "varchar", value: "" },
  { col: "fun_fact", type: "varchar", value: "" },
];

export const stats = [
  { value: 4, suffix: "+", label: "years in data" },
  { value: 25, suffix: "%", label: "faster batch runs" },
  { value: 60, suffix: "%", label: "less manual ops" },
];

// Put your resume in /public and set the file name here. A PDF is best (export from Word: File → Save As → PDF).
// Served at <site>/<basePath>/<file>; see components/Resume.ts for how the URL is built.
export const resumeFile = "Divyasree_Vemula_Resume.pdf";

export type FlowNode = { label: string; sub: string; desc: string };
export type Viz = {
  title: string;
  nodes: FlowNode[];
  codeLabel: string;
  code: string; // illustrative snippet, shown under an "illustrative" label
  metric?: { value: string; label: string };
};

export type Role = {
  title: string;
  company: string;
  place: string;
  period: string;
  story: string; // one short line (≤12 words): what you did
  impact: Impact[]; // the results, rendered as animated stats
  tools: string[];
  viz?: Viz;
};

// value: number -> counts up on scroll. kind "down"/"up" also draws an animated before→after bar.
// value: string -> shown as-is with a drawn underline (for wins that aren't percentages).
export type Impact = { value: number | string; suffix?: string; kind?: "down" | "up"; label: string };

export const experience: Role[] = [
  {
    title: "Data Analyst & AI Generalist",
    company: "Interact Health PRO",
    place: "Winnipeg, MB (Remote) · Internship",
    period: "May 2025 – Sep 2025",
    story: "Automated 5 GenAI pipelines and shipped domain-specific AI agents.",
    impact: [
      { value: 60, suffix: "%", kind: "down", label: "manual ops overhead" },
      { value: 25, suffix: "%", kind: "up", label: "user engagement" },
      { value: 30, suffix: "%", kind: "down", label: "stakeholder time-to-insight" },
    ],
    tools: ["Make.com", "Airtable", "LLM APIs", "JSON Schema", "Python"],
    viz: {
      title: "Ingestion & curation automation",
      nodes: [
        { label: "Airtable", sub: "intake", desc: "New records and form submissions land in Airtable and trigger the scenario." },
        { label: "Make.com", sub: "orchestrate", desc: "Scenario routes, cleans and enriches each record, then calls the LLM API." },
        { label: "LLM API", sub: "generate", desc: "Domain agent returns output constrained to a structured JSON schema." },
        { label: "Validate", sub: "schema + eval", desc: "Output is checked against the schema and a prompt-evaluation set before use." },
        { label: "Report", sub: "monitor", desc: "Automated reports track AI workflow accuracy and pipeline performance." },
      ],
      codeLabel: "agent_output.schema.json",
      code: `{
  "type": "object",
  "required": ["summary", "risk_flag", "next_step"],
  "properties": {
    "summary":   { "type": "string", "maxLength": 280 },
    "risk_flag": { "enum": ["none", "review", "urgent"] },
    "next_step": { "type": "string" }
  }
}`,
    },
  },
  {
    title: "Integration & Data Analyst",
    company: "Parian Logistics Inc.",
    place: "Winnipeg, MB (Hybrid)",
    period: "Oct 2024 – Apr 2025",
    story: "Kept logistics data flowing: Db2 → SSIS → Azure Storage → Cognos.",
    impact: [
      { value: "0", label: "pipeline run failures after tuning" },
      { value: "E2E", label: "data lineage documented for audits" },
    ],
    tools: ["SSIS", "IBM Db2", "ADLS Gen2", "Cognos", "SQL"],
    viz: {
      title: "Integration & lineage",
      nodes: [
        { label: "IBM Db2", sub: "source views", desc: "Optimized views expose clean, joined logistics data to downstream jobs." },
        { label: "SSIS", sub: "scheduled ETL", desc: "Tuned packages move data on schedule with error handling and no data loss." },
        { label: "Azure Storage", sub: "staging", desc: "Structured extracts are staged in Azure Storage for enterprise analytics." },
        { label: "Cognos", sub: "reporting", desc: "Self-serve dashboards for warehouse operations, with validated query performance." },
        { label: "Lineage", sub: "audit trail", desc: "Source-to-report lineage documented for audits and compliance." },
      ],
      codeLabel: "vw_shipment_status.sql",
      code: `CREATE VIEW vw_shipment_status AS
SELECT s.shipment_id,
       s.status,
       w.warehouse_name,
       DATEDIFF(HOUR, s.picked_at, s.shipped_at) AS dwell_hours
FROM   shipments s
JOIN   warehouses w ON w.id = s.warehouse_id
WHERE  s.shipped_at IS NOT NULL;`,
    },
  },
  {
    title: "Volunteer Data Engineer",
    company: "Volunteer Engagement",
    place: "Remote",
    period: "Sep 2023 – Sep 2024",
    story: "Automated donor pipelines and self-serve reports for a non-profit.",
    impact: [
      { value: "0", label: "manual extracts needed by leadership" },
      { value: "Team", label: "wide adoption of hygiene standards" },
    ],
    tools: ["Azure Data Factory", "SQL", "Power BI"],
    viz: {
      title: "Donor data pipeline",
      nodes: [
        { label: "Donor files", sub: "raw", desc: "Donation exports arrive in inconsistent formats from several sources." },
        { label: "ADF", sub: "ingest", desc: "Azure Data Factory automates ingestion on a schedule." },
        { label: "Clean", sub: "hygiene", desc: "Standard hygiene rules dedupe and normalize records." },
        { label: "Report", sub: "visual", desc: "Reproducible reports show donor engagement trends to leadership." },
      ],
      codeLabel: "dedupe_donors.sql",
      code: `WITH ranked AS (
  SELECT *, ROW_NUMBER() OVER (
    PARTITION BY LOWER(email) ORDER BY updated_at DESC) AS rn
  FROM stg_donors
)
SELECT * FROM ranked WHERE rn = 1;`,
    },
  },
  {
    title: "Data Engineer",
    company: "Flight Centre Travel Group",
    place: "Toronto, ON (Remote)",
    period: "Jan 2023 – Aug 2023",
    story: "Moved Salesforce CRM data into Azure and sped up SSIS.",
    impact: [
      { value: 25, suffix: "%", kind: "down", label: "batch run time" },
      { value: "CRM→BI", label: "centralized Salesforce reporting" },
    ],
    tools: ["Azure Data Factory", "Blob Storage", "SSIS", "T-SQL", "Azure DevOps"],
    viz: {
      title: "Azure Data Factory pipeline",
      nodes: [
        { label: "Salesforce CRM", sub: "source", desc: "Transactional CRM data is the source system." },
        { label: "ADF Copy", sub: "ingest", desc: "An ADF pipeline copies CRM transactions on a trigger, with retries and run logging." },
        { label: "Blob Storage", sub: "staging", desc: "Raw extracts land in Azure Blob Storage as the central staging layer." },
        { label: "SSIS + SQL", sub: "transform", desc: "High-throughput SSIS workflows transform data; queries profiled and tuned on large datasets." },
        { label: "BI Reports", sub: "serve", desc: "Centralized business intelligence reporting reads the curated output." },
      ],
      codeLabel: "pipeline.json",
      code: `{
  "name": "pl_salesforce_to_blob",
  "activities": [{
    "name": "CopyOpportunities",
    "type": "Copy",
    "source": { "type": "SalesforceSource" },
    "sink":   { "type": "DelimitedTextSink" },
    "policy": { "retry": 3, "timeout": "0.02:00:00" }
  }]
}`,
    },
  },
  {
    title: "Application Support Analyst",
    company: "Sitel Group",
    place: "Toronto, ON (Remote) · Contract",
    period: "Jun 2022 – Dec 2022",
    story: "Resolved QuickBooks invoicing issues and fixed root causes with engineering.",
    impact: [
      { value: 95, suffix: "%", label: "first-contact resolution rate" },
      { value: 30, suffix: "%", kind: "down", label: "recurring escalations" },
      { value: 20, suffix: "%", kind: "down", label: "new-agent ramp-up time" },
    ],
    tools: ["QuickBooks", "Troubleshooting", "Root-cause analysis", "Documentation"],
  },
  {
    title: "System & Database Engineer",
    company: "Shanta Software Solutions Pvt. Ltd.",
    place: "Hyderabad, India",
    period: "Mar 2019 – May 2020",
    story: "Designed schemas, integrated databases, tuned slow queries.",
    impact: [
      { value: "ER", label: "schemas & architecture authored" },
      { value: "Index", label: "tuning cleared query bottlenecks" },
    ],
    tools: ["SQL", "ER modelling", "Index tuning", "Testing"],
    viz: {
      title: "Database tuning loop",
      nodes: [
        { label: "Design", sub: "ER schema", desc: "Architecture diagrams and ER schemas authored to client specifications." },
        { label: "Integrate", sub: "implement", desc: "Enterprise software and database integrations implemented." },
        { label: "Test", sub: "unit + integration", desc: "Comprehensive unit and integration testing before release." },
        { label: "Profile", sub: "find bottleneck", desc: "Code and query profiling pinpoint slow paths." },
        { label: "Index", sub: "optimize", desc: "Index tuning removes bottlenecks, then the loop repeats." },
      ],
      codeLabel: "tune_index.sql",
      code: `-- find the slow lookup, then cover it
CREATE NONCLUSTERED INDEX ix_orders_customer_date
ON orders (customer_id, order_date)
INCLUDE (status, total);`,
    },
  },
];

export type Project = {
  name: string;
  blurb: string;
  details: string[];
  stack: string[];
  href?: string; // add a repo/demo URL to make the whole card a link
  links?: { label: string; href: string }[]; // several links (e.g. live site + repo); shown as a row, card itself isn't a link
  note?: string; // small muted line, e.g. why a repo is private
  scene?: "vanet" | "loonie" | "health"; // optional animated illustration on the card
};

export const projects: Project[] = [
  {
    name: "LoonieList Grocery Dashboard",
    blurb: "What everyday groceries cost across Canada, by province and over time: the end-to-end analytics warehouse and BI report behind LoonieList.",
    details: [
      "Python ingest of Statistics Canada retail prices and food CPI into Google BigQuery, with retries and a checksum manifest.",
      "dbt star schema (staging → core → marts) guarded by 53 data-quality tests: grain, relationships, price ranges, freshness.",
      "5-page Power BI report with DAX measures and a custom theme: headline basket, province compare, item lookup, prices vs CPI.",
      "Refreshed every month by GitHub Actions; every number is an official StatCan figure.",
    ],
    stack: ["Python", "BigQuery", "dbt", "Power BI", "DAX", "GitHub Actions"],
    note: "Dashboard repository is private while LoonieList is in testing. Happy to share access or walk through it live.",
    scene: "loonie",
  },
  {
    name: "LoonieList Web App",
    blurb: "The interactive Canadian grocery price comparison website built to help shoppers track basket totals, compare store prices, and spot inflation trends.",
    details: [
      "Clean web interface letting Canadian shoppers search everyday grocery staples, compare provincial pricing, and build a personal basket.",
      "Powered by the same curated Statistics Canada & grocery pricing model behind the LoonieList analytics dashboard.",
      "Designed for fast, clutter-free price lookup across mobile and desktop viewports.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "SQL", "BigQuery"],
    note: "Currently in private testing alongside the LoonieList dashboard. Demo available on request.",
    scene: "loonie",
  },
  {
    name: "Universal Health",
    blurb: "How many people worldwide can't get, afford or understand health care, in open WHO and World Bank data for 199 countries.",
    details: [
      "Python ingest from the WHO Global Health Observatory and World Bank APIs, with retries and backoff.",
      "dbt + DuckDB bronze / silver / gold layers with 18 tests, including a check that headline figures match the API data.",
      "Two front ends from one gold layer: a Power BI report and a library-free HTML/SVG web dashboard.",
      "Monthly refresh with GitHub Actions; every figure shows its source and year.",
    ],
    stack: ["Python", "dbt", "DuckDB", "SQL", "Power BI", "GitHub Actions"],
    links: [
      { label: "Live dashboard", href: "https://health.itsdivyasree.com" },
      { label: "Code", href: "https://github.com/divyasreevemula8/Universal-Health-Data" },
    ],
    scene: "health",
  },
  {
    name: "Kinwise: Plain-Language Health Guide",
    blurb: "A free, browser-only tool that helps patients and families understand medical reports and ask the right questions sooner, for the UK, Canada, the US and India.",
    details: [
      "Parser that pulls lab values out of unstructured report text and normalizes units and formats across countries (µmol/L or mg/dL, lakhs or ×10⁹/L, reference ranges, dates).",
      "Published clinical scores (MELD-Na, MELD 3.0, Child-Pugh, FIB-4, CKD-EPI 2021 with KDIGO and others), each checked against its source.",
      "Handles real-world edge cases: negation (\"no ascites\"), units written before values, qualifiers like \"(Direct)\" or \"(Urine)\".",
      "Runs entirely in the browser with no backend, so no personal data leaves the device.",
    ],
    stack: ["JavaScript", "HTML", "CSS", "Node.js", "Playwright"],
    note: "Personal project: not medical advice and not yet clinically reviewed.",
  },
  {
    name: "Bandhu: Voice Persona & Agent Platform",
    blurb: "Autonomous multi-agent platform for personalized voice preservation and proactive care, built with Google Gemini, neural voice cloning, and Cloud Run.",
    details: [
      "Automated WhatsApp chat ingestion pipeline extracting lexical patterns, regional dialect nuances, and relationship context into structured PersonaProfiles.",
      "Zero-shot neural voice cloning (IndicF5) with low-latency Google Cloud TTS fallback for real-time conversational audio.",
      "Agentic reasoning loop using Gemini function calling, Firestore session memory, and scheduled proactive check-ins deployed on Cloud Run.",
    ],
    stack: ["Python", "Google Gemini", "FastAPI", "IndicF5", "Firestore", "Cloud Run"],
    note: "Personal AI project. Happy to demo live.",
  },
];

export const education = [
  { title: "Data Science Lab", place: "WorldQuant University", period: "now" },
  { title: "Post-Graduate Diploma, Data Analytics for Business (GPA 4.0/4.0)", place: "St. Clair College, Windsor ON", period: "2020 – 2022" },
  { title: "B.E., Electronics & Communication Engineering (CGPA 8.0/10)", place: "Kakatiya Institute of Technology & Science, India", period: "2015 – 2019" },
];

// LinkedIn recommendations, quoted verbatim. `highlight` must be an exact substring of `quote`;
// it gets a marker-style highlight that sweeps in. Add more by appending objects here.
export type Testimonial = { name: string; title: string; relation: string; date: string; quote: string; highlight?: string };
export const testimonials: Testimonial[] = [
  {
    name: "Sagar Rajbhandari",
    title: "IT Infrastructure Administrator at Urban Barn",
    relation: "Senior colleague at Parian Logistics",
    date: "November 2026",
    quote:
      "I had the pleasure of working with Divya at Parian Logistics and was consistently impressed by her technical expertise, analytical mindset, and collaborative approach. she has a strong ability to understand complex business requirements, translate them into effective technical solutions, and ensure seamless data integration across systems. Her attention to detail, problem-solving skills, and commitment to data accuracy make her a valuable asset to any team. Beyond her technical capabilities, Divya is a reliable and approachable colleague who communicates effectively and works exceptionally well with others. I highly recommend her to any organization looking for a skilled Integration and Data Analyst.",
    highlight: "translate them into effective technical solutions, and ensure seamless data integration across systems",
  },
  {
    name: "Todd McDermid",
    title: "Data Engineering Innovator",
    relation: "Managed Divyasree directly",
    date: "August 2023",
    quote:
      "Divya presented an exceptionally enthusiastic demeanour, willing to dive in to a very unfamiliar domain and existing data pipeline process. She attempts to solve problems on her own initiative and takes direction well, circumventing minor roadblocks independently, learning new technologies and techniques quickly. I would consider her proficient in Azure Data Factory, including ADF's Data Flows' more advanced transformations and expressions.",
    highlight: "proficient in Azure Data Factory, including ADF's Data Flows' more advanced transformations and expressions",
  },
  {
    name: "Lisandro Vargas",
    title: "Project Control Officer at CGI",
    relation: "Worked with Divyasree on the same team",
    date: "March 2026",
    quote:
      "Divyasree is eager to put into practice her education and experience, she is very respectful and a great team member to work with. Any team would benefit from working with her as she puts the extra time into her work to make sure the expectation are not just met but surpassed.",
    highlight: "the expectation are not just met but surpassed",
  },
];
export const recommendationsUrl = `${profile.linkedin}/details/recommendations/`;

export const nav = [
  { label: "Things I Built", href: "#projects" },
  { label: "Where I've Been", href: "#experience" },
  { label: "What People Say", href: "#testimonials" },
  { label: "My Toolkit", href: "#skills" },
  { label: "Let's Talk", href: "#contact" },
];
