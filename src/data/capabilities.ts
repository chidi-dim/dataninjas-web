// Page content for /services/<slug> (vendor‑neutral data services) and for the
// Microsoft‑specific pages under /microsoft-fabric/<slug>.
// RULE: the general `services` list must stay platform‑neutral. If a vendor is named,
// name several (e.g. "Snowflake, Databricks, BigQuery or Microsoft Fabric").
export type Capability = {
  slug: string;
  label: string;
  title: string;
  icon: 'pipes' | 'warehouse' | 'chart' | 'shield' | 'migrate' | 'chat' | 'compass' | 'layers';
  summary: string;
  lede: string;
  problemTitle: string;
  problem: string;
  items: { title: string; text: string }[];
  examples?: { title: string; items: string[] };
  outcomes: string[];
  tools: string[];
  toolsTitle?: string;
  faq: { q: string; a: string }[];
};

export const approach = [
  { title: 'Discover', text: 'Understand your data, systems, people and goals.' },
  { title: 'Design', text: 'Agree the target architecture and a dated plan.' },
  { title: 'Build', text: 'Deliver in short cycles, with working results early.' },
  { title: 'Deploy', text: 'Go live safely, with monitoring from day one.' },
  { title: 'Enable', text: 'Hand over, document and train your team.' },
];

// ── General data services (platform‑neutral) ───────────────────────────────
export const services: Capability[] = [
  {
    slug: 'data-strategy',
    label: 'Data strategy & readiness',
    title: 'Data strategy & readiness assessment',
    icon: 'compass',
    summary: 'Know where your data stands and what to do next — before you spend.',
    lede: 'Find out how ready your data is for analytics and AI, which platform fits, and what to do first — with a costed, prioritised roadmap.',
    problemTitle: 'A clear plan before a big spend.',
    problem: 'Organisations are under pressure to “do AI” while their data is scattered, inconsistent and hard to trust. We take an honest look at what you have, compare the options without a sales agenda, and give you a plan you can act on.',
    items: [
      { title: 'Data estate review', text: 'Sources, pipelines, reports, skills and costs — what works and what doesn’t.' },
      { title: 'Data & AI readiness', text: 'Is your data clean, governed and documented enough for AI? Where are the gaps?' },
      { title: 'Platform selection', text: 'Vendor‑neutral comparison of the platforms that fit your needs and budget.' },
      { title: 'Target architecture', text: 'A practical design for how data should flow, be stored and be used.' },
      { title: 'Roadmap & business case', text: 'Prioritised steps, effort, costs and the value each step unlocks.' },
      { title: 'Operating model', text: 'Who owns what, which skills you need, and when to build or buy.' },
    ],
    outcomes: ['An honest view of your data today', 'A platform choice you can defend', 'A costed, prioritised roadmap', 'Quick wins you can start straight away'],
    tools: ['Vendor‑neutral', 'Snowflake', 'Databricks', 'Google BigQuery', 'Amazon Redshift', 'Microsoft Fabric'],
    toolsTitle: 'Platforms we compare',
    faq: [
      { q: 'How long does an assessment take?', a: 'Usually two to three weeks, depending on how many systems and teams are involved.' },
      { q: 'Will you push a particular vendor?', a: 'No. We recommend what fits your data, skills and budget, and explain why.' },
      { q: 'What do we get at the end?', a: 'A written roadmap, a target architecture, cost estimates and a readout session with your leadership.' },
    ],
  },
  {
    slug: 'data-engineering',
    label: 'Data engineering & integration',
    title: 'Data engineering & integration',
    icon: 'pipes',
    summary: 'Reliable pipelines that bring your data together and keep it fresh.',
    lede: 'Reliable, automated pipelines that bring your data together and keep it fresh — so reports and AI run on numbers people trust.',
    problemTitle: 'Turn scattered data into one trusted source.',
    problem: 'Most teams have data spread across finance systems, CRMs, spreadsheets and SaaS tools, stitched together by fragile scripts. We replace that with monitored pipelines and a clear raw‑to‑gold structure your team can understand and run.',
    items: [
      { title: 'Data pipelines', text: 'Batch and incremental loads with logging, alerts and automatic retries.' },
      { title: 'Data integration', text: 'Connect databases, APIs, SaaS apps and files into one platform.' },
      { title: 'Medallion architecture', text: 'Raw, bronze, silver and gold layers with clear ownership and rules.' },
      { title: 'Real‑time data', text: 'Streaming and event data for the cases where minutes matter.' },
      { title: 'Data quality checks', text: 'Tests that catch bad data before it reaches a report.' },
      { title: 'ETL modernisation', text: 'Replace legacy, hand‑built jobs with maintainable, documented pipelines.' },
    ],
    outcomes: ['Fresh data on a predictable schedule', 'Fewer failed refreshes and late reports', 'One documented place for every source', 'A foundation ready for analytics and AI'],
    tools: ['Databricks', 'Snowflake', 'dbt', 'Apache Spark', 'Apache Airflow', 'Kafka', 'Fivetran', 'AWS Glue', 'Google Dataflow', 'Azure Data Factory'],
    faq: [
      { q: 'Can you work with our existing sources?', a: 'Yes. We connect to common databases, APIs, SaaS tools and file drops, and build custom connectors where needed.' },
      { q: 'Which platforms do you build on?', a: 'Whichever fits — Databricks, Snowflake, BigQuery, AWS, Google Cloud or Microsoft. We are not tied to one vendor.' },
      { q: 'Who looks after the pipelines afterwards?', a: 'Your team, with documentation and training — or us, on a monthly support plan.' },
    ],
  },
  {
    slug: 'data-warehousing',
    label: 'Data warehousing',
    title: 'Data warehousing & lakehouse',
    icon: 'warehouse',
    summary: 'Warehouses and lakehouses modelled for fast, trusted reporting.',
    lede: 'Design and build a modern warehouse or lakehouse that turns raw data into fast, consistent answers for the whole business.',
    problemTitle: 'One version of the truth.',
    problem: 'When every report calculates revenue its own way, nobody trusts the numbers. We design a single model with agreed definitions, so finance, sales and operations see the same figures — quickly.',
    items: [
      { title: 'Warehouse & lakehouse design', text: 'The right architecture for your volumes, workloads and skills.' },
      { title: 'Dimensional modelling', text: 'Clear facts and dimensions, with shared dates, customers and products.' },
      { title: 'Semantic layer', text: 'One set of business definitions that every report and tool uses.' },
      { title: 'Performance tuning', text: 'Partitioning, clustering, aggregations and query tuning for speed.' },
      { title: 'Cost control', text: 'Right‑sized compute and scheduling so the bill stays predictable.' },
      { title: 'Security', text: 'Row‑level security and access rules built in from the start.' },
    ],
    outcomes: ['One version of the truth', 'Faster reports and queries', 'Lower, predictable running costs', 'Ready for dashboards and AI'],
    tools: ['Snowflake', 'Databricks', 'Google BigQuery', 'Amazon Redshift', 'PostgreSQL', 'dbt', 'Microsoft Fabric'],
    faq: [
      { q: 'Warehouse or lakehouse — which do we need?', a: 'It depends on your data, skills and how the data will be used. Often a mix. We recommend based on your situation.' },
      { q: 'Can you improve our existing warehouse?', a: 'Yes. We can review, tune and remodel what you have, or plan a move to a new platform.' },
      { q: 'How long does a warehouse take?', a: 'A first business area is usually live in weeks, then we extend it area by area.' },
    ],
  },
  {
    slug: 'data-migration',
    label: 'Data migration',
    title: 'Data migration & modernisation',
    icon: 'migrate',
    summary: 'Move data between platforms, clouds and applications — safely.',
    lede: 'Move your data, pipelines and reports from one platform to another — between clouds, warehouses or business applications — without losing data or breaking reports.',
    problemTitle: 'Migrations fail on detail. We sweat it.',
    problem: 'Most migrations overrun because of hidden dependencies, messy data and numbers that don’t match on the other side. We map everything first, run old and new side by side, and prove the numbers match before anyone switches over.',
    items: [
      { title: 'Cloud‑to‑cloud migration', text: 'Move workloads between AWS, Google Cloud and Azure with minimal downtime.' },
      { title: 'Warehouse migration', text: 'From legacy or on‑premises warehouses to modern cloud platforms.' },
      { title: 'Application data migration', text: 'CRM and ERP moves, with mapping, cleansing and de‑duplication.' },
      { title: 'Report migration', text: 'Rebuild reports and dashboards on the new platform, checked against the old.' },
      { title: 'Reconciliation & testing', text: 'Automated checks that prove the numbers match before cut‑over.' },
      { title: 'Cut‑over & support', text: 'A planned switch‑over and support while your team settles in.' },
    ],
    examples: {
      title: 'Typical migrations',
      items: ['Salesforce → Dynamics 365 (and the other way round)', 'AWS → Google Cloud Platform', 'On‑premises SQL Server or Oracle → Snowflake or BigQuery', 'Teradata or Netezza → a cloud warehouse', 'Hadoop → Databricks', 'One BI tool to another, e.g. Qlik → Tableau or Looker'],
    },
    outcomes: ['No lost or mismatched data', 'No reporting downtime', 'Legacy costs switched off sooner', 'A cleaner platform than the one you left'],
    tools: ['AWS', 'Google Cloud', 'Azure', 'Snowflake', 'Databricks', 'Salesforce', 'Dynamics 365', 'SAP', 'Oracle'],
    faq: [
      { q: 'Will our reports go down?', a: 'No. Old and new run side by side until the numbers match, then we switch.' },
      { q: 'Can you migrate CRM and ERP data, not just warehouses?', a: 'Yes — including mapping, cleansing, de‑duplication and testing with your business users.' },
      { q: 'How do you prove the numbers match?', a: 'We run reconciliation checks on key measures and share the results before cut‑over.' },
    ],
  },
  {
    slug: 'analytics-dashboards',
    label: 'Analytics & dashboards',
    title: 'Analytics & dashboards',
    icon: 'chart',
    summary: 'Dashboards people actually use, built on a clean model.',
    lede: 'Turn data into clear, trusted dashboards that managers open every day — on the BI tool that suits you, built on a clean model and set up to scale.',
    problemTitle: 'Reports people trust and actually use.',
    problem: 'Too many reports, slow refreshes and numbers that never match. We rationalise your reporting, rebuild it on a shared model with agreed definitions, and set it up so it stays tidy as you grow.',
    items: [
      { title: 'Reports & dashboards', text: 'Executive, operational and self‑service reports designed for decisions.' },
      { title: 'Metrics & definitions', text: 'Shared KPIs written once and reused in every report.' },
      { title: 'Self‑service analytics', text: 'Well‑modelled data your analysts can explore on their own.' },
      { title: 'Performance tuning', text: 'Faster dashboards through better models and queries.' },
      { title: 'Embedded analytics', text: 'Dashboards inside your own products and portals.' },
      { title: 'Training', text: 'Hands‑on sessions so your team can build confidently.' },
    ],
    outcomes: ['Clearer insight for every team', 'Faster, more reliable dashboards', 'Fewer duplicate reports', 'Higher adoption across the business'],
    tools: ['Tableau', 'Looker', 'Power BI', 'Qlik', 'Metabase', 'Apache Superset'],
    toolsTitle: 'BI tools we work with',
    faq: [
      { q: 'Which BI tool should we use?', a: 'The one that fits your data, users and budget. We work across the main tools and will tell you honestly.' },
      { q: 'Can you fix slow dashboards?', a: 'Usually. Most slowness comes from the data model, not the visuals, and that is where we start.' },
      { q: 'Do you build dashboards or train our team?', a: 'Both. Most clients want a few key dashboards built properly, and their team trained to do the rest.' },
    ],
  },
  {
    slug: 'conversational-analytics',
    label: 'AI & conversational analytics',
    title: 'AI & conversational analytics',
    icon: 'chat',
    summary: 'Let people ask questions in plain English and get trusted answers.',
    lede: 'Give managers an AI assistant that answers questions about sales, finance or operations in plain English — on your own governed data, respecting who can see what.',
    problemTitle: 'Answers in seconds, not a ticket in a queue.',
    problem: 'Business teams wait days for simple numbers. Conversational analytics lets them ask directly — but only works if the data underneath is clean, well defined and secured. We build both: the foundation and the assistant.',
    items: [
      { title: 'Use‑case selection', text: 'Pick the business area and questions with the biggest payoff.' },
      { title: 'Data preparation', text: 'Clean models and clear definitions the AI can rely on.' },
      { title: 'Assistant build', text: 'Configure and tune an AI data assistant with your terms and examples.' },
      { title: 'Accuracy testing', text: 'A test set of real questions with signed‑off answers.' },
      { title: 'Guardrails & permissions', text: 'The assistant only sees data each user is allowed to see.' },
      { title: 'Rollout', text: 'Access in the tools people already use, such as Slack or Teams.' },
    ],
    outcomes: ['Faster answers for business teams', 'Fewer ad‑hoc report requests', 'AI you can trust and audit', 'A clear path from pilot to rollout'],
    tools: ['Snowflake Cortex Analyst', 'Databricks AI/BI Genie', 'Google Looker with Gemini', 'Microsoft Fabric data agents', 'Custom LLM assistants'],
    toolsTitle: 'Platforms we build on',
    faq: [
      { q: 'How accurate is it?', a: 'We agree a test set of real questions up front and measure the assistant against it before anyone relies on it.' },
      { q: 'Is our data safe?', a: 'Yes. We build on your own platform and permissions, so people only see what they are already allowed to see.' },
      { q: 'What do we need first?', a: 'Reasonably clean, well‑defined data for one business area. If you are not there yet, we help you get there.' },
    ],
  },
  {
    slug: 'data-governance',
    label: 'Data governance',
    title: 'Data governance & data quality',
    icon: 'shield',
    summary: 'Know what data you have, who can see it, and whether it’s right.',
    lede: 'Know what data you have, who can see it, where it flows and whether it’s right — so you can open it up to analytics and AI safely.',
    problemTitle: 'Governance that enables, not blocks.',
    problem: 'AI tools will happily surface sensitive data to the wrong person, and nobody trusts numbers without knowing where they came from. We put practical governance in place so the right data is easy to find and safe to use.',
    items: [
      { title: 'Data catalog & lineage', text: 'See what data exists, where it came from and who owns it.' },
      { title: 'Classification', text: 'Find and label sensitive and personal data.' },
      { title: 'Access control', text: 'Role‑based and row‑level security that matches your organisation.' },
      { title: 'Data quality', text: 'Agreed rules and monitoring for your most important data.' },
      { title: 'AI readiness', text: 'Policies and protection so AI only sees what it should.' },
      { title: 'Compliance', text: 'Evidence for auditors and regulators, without the spreadsheets.' },
    ],
    outcomes: ['Sensitive data found and protected', 'Clear ownership of key data', 'Safer rollout of AI', 'Faster answers for auditors'],
    tools: ['Collibra', 'Alation', 'Atlan', 'Databricks Unity Catalog', 'Snowflake Horizon', 'Microsoft Purview', 'Great Expectations'],
    faq: [
      { q: 'Do we need a governance tool?', a: 'Not always. We start with the rules and ownership, then recommend a tool if it will genuinely help.' },
      { q: 'Will governance slow our teams down?', a: 'Not if it is set up well. The aim is to make the right data easy to find and safe to use.' },
      { q: 'We are in a regulated industry. Can you help?', a: 'Yes. We have worked with financial services and government data, and design for audit from the start.' },
    ],
  },
];

// ── Microsoft‑specific pages (live under /microsoft-fabric/) ────────────────
export const microsoftPages: Capability[] = [
  {
    slug: 'power-bi',
    label: 'Power BI',
    title: 'Power BI & enterprise reporting',
    icon: 'chart',
    summary: 'Power BI reports on a clean semantic model, plus Premium to Fabric moves.',
    lede: 'Clear, trusted Power BI dashboards on a clean semantic model — and a smooth move from Power BI Premium to Fabric capacity.',
    problemTitle: 'Power BI people trust and actually use.',
    problem: 'Too many reports, slow refreshes and numbers that never match. We rationalise your Power BI estate, rebuild it on shared semantic models, and set up workspaces and capacity so it stays fast and tidy as you grow.',
    items: [
      { title: 'Reports & dashboards', text: 'Executive, operational and self‑service Power BI reports.' },
      { title: 'Semantic model design', text: 'Shared measures and definitions in DAX, written once and reused.' },
      { title: 'Premium to Fabric', text: 'Move from Power BI Premium (P SKU) to the right Fabric capacity.' },
      { title: 'Performance tuning', text: 'Faster visuals and refreshes through better models and DAX.' },
      { title: 'Workspace governance', text: 'Workspaces, deployment pipelines and access rules done properly.' },
      { title: 'Copilot in Power BI', text: 'Set up so Copilot answers from well‑defined, governed models.' },
    ],
    outcomes: ['Faster, more reliable Power BI', 'Fewer duplicate reports', 'Capacity sized so costs stay flat', 'Ready for Copilot'],
    tools: ['Power BI', 'DAX', 'Fabric capacity', 'Deployment pipelines', 'Copilot in Power BI'],
    faq: [
      { q: 'Our Power BI Premium capacity is ending. Can you help?', a: 'Yes. We size the right Fabric capacity and move your workspaces with no reporting downtime.' },
      { q: 'Can you fix slow Power BI reports?', a: 'Usually. Most slowness comes from the semantic model, not the visuals, and that is where we start.' },
      { q: 'Do you build reports or train our team?', a: 'Both. Most clients want a few key reports built properly, and their team trained to do the rest.' },
    ],
  },
  {
    slug: 'purview',
    label: 'Microsoft Purview',
    title: 'Data governance with Microsoft Purview',
    icon: 'shield',
    summary: 'Classify, protect and catalog Microsoft data — before Copilot touches it.',
    lede: 'Set up Microsoft Purview so your Fabric, Microsoft 365 and Azure data is labelled, protected and easy to find — ready for Copilot and AI agents.',
    problemTitle: 'Make Copilot safe before you switch it on.',
    problem: 'Copilot and Fabric data agents will surface whatever a user can technically reach. We use Purview to find sensitive data, apply labels and policies, and give you lineage and a catalog across your Microsoft estate.',
    items: [
      { title: 'Sensitivity labels', text: 'Find and label sensitive data automatically across Microsoft 365 and Fabric.' },
      { title: 'Data catalog & lineage', text: 'Purview Unified Catalog across Fabric, Azure and more.' },
      { title: 'Access control', text: 'Entra ID groups, Fabric workspace roles and row‑level security.' },
      { title: 'Copilot readiness', text: 'Policies so Copilot and agents only see what they should.' },
      { title: 'Data loss prevention', text: 'DLP policies that stop sensitive data leaving.' },
      { title: 'Compliance reporting', text: 'Evidence for auditors from Purview, not spreadsheets.' },
    ],
    outcomes: ['Sensitive data found and labelled', 'Safer Copilot and agent rollout', 'Clear lineage across Fabric', 'Faster answers for auditors'],
    tools: ['Microsoft Purview', 'Sensitivity labels', 'Microsoft Entra ID', 'Fabric security', 'Copilot'],
    faq: [
      { q: 'Do we need Purview to use Fabric?', a: 'No, but it makes governing Fabric much easier, and it is essential before wide Copilot use.' },
      { q: 'Which licences do we need?', a: 'It depends on the features. We map what you already own before recommending anything new.' },
      { q: 'We are in a regulated industry. Can you help?', a: 'Yes. We design for audit from the start.' },
    ],
  },
];
