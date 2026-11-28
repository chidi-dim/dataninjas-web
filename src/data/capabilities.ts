// Service capability pages. Each one becomes a page at /services/<slug>.
// Migration and AI are covered by their offer pages (data-migration, talk-to-your-data).
export type Capability = {
  slug: string;
  label: string;
  title: string;
  icon: 'pipes' | 'warehouse' | 'chart' | 'shield';
  summary: string;
  lede: string;
  problemTitle: string;
  problem: string;
  items: { title: string; text: string }[];
  outcomes: string[];
  tools: string[];
  relatedOffers: string[];
  faq: { q: string; a: string }[];
};

export const approach = [
  { title: 'Discover', text: 'Understand your data, systems, people and goals.' },
  { title: 'Design', text: 'Agree the target architecture and a dated plan.' },
  { title: 'Build', text: 'Deliver in short cycles, with working results early.' },
  { title: 'Deploy', text: 'Go live safely, with monitoring from day one.' },
  { title: 'Enable', text: 'Hand over, document and train your team.' },
];

export const capabilities: Capability[] = [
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
      { title: 'Real‑time data', text: 'Streaming and event data where minutes matter, using Fabric Real‑Time Intelligence.' },
      { title: 'Data quality checks', text: 'Tests that catch bad data before it reaches a report.' },
      { title: 'ETL modernisation', text: 'Move legacy SSIS or hand‑built jobs to Fabric Data Factory and notebooks.' },
    ],
    outcomes: ['Fresh data on a predictable schedule', 'Fewer failed refreshes and late reports', 'One documented place for every source', 'A foundation ready for analytics and AI'],
    tools: ['Fabric Data Factory', 'Fabric notebooks (PySpark, SQL)', 'Azure Data Factory', 'Lakehouse', 'Eventstreams'],
    relatedOffers: ['fabric-readiness-assessment', 'managed-fabric'],
    faq: [
      { q: 'Can you work with our existing sources?', a: 'Yes. We connect to common databases, APIs, SaaS tools and file drops, and build custom connectors where needed.' },
      { q: 'Do you only build on Microsoft Fabric?', a: 'Fabric is our specialism, but we also work with Azure Data Factory, Databricks and SQL‑based platforms.' },
      { q: 'Who looks after the pipelines afterwards?', a: 'Your team, with documentation and training — or us, through Managed Fabric.' },
    ],
  },
  {
    slug: 'data-warehousing',
    label: 'Data warehousing',
    title: 'Data warehousing & lakehouse',
    icon: 'warehouse',
    summary: 'Lakehouses and warehouses modelled for fast, trusted reporting.',
    lede: 'Design and build a modern warehouse or lakehouse that turns raw data into fast, consistent answers for the whole business.',
    problemTitle: 'From data to a modern warehouse.',
    problem: 'When every report calculates revenue its own way, nobody trusts the numbers. We design a single model with agreed definitions, so finance, sales and operations see the same figures — quickly.',
    items: [
      { title: 'Lakehouse & warehouse design', text: 'The right mix of Fabric Lakehouse and Warehouse for your workloads.' },
      { title: 'Dimensional modelling', text: 'Clear facts and dimensions, with shared dates, customers and products.' },
      { title: 'Semantic models', text: 'One set of business definitions that every report uses.' },
      { title: 'Performance tuning', text: 'Partitioning, aggregations and query tuning for speed.' },
      { title: 'Cost control', text: 'Capacity sizing and workload scheduling so the bill stays predictable.' },
      { title: 'Security', text: 'Row‑level security and access rules built in from the start.' },
    ],
    outcomes: ['One version of the truth', 'Faster reports and queries', 'Lower, predictable running costs', 'Ready for Power BI and AI'],
    tools: ['Fabric Warehouse', 'Fabric Lakehouse', 'OneLake', 'Power BI semantic models', 'SQL'],
    relatedOffers: ['fabric-readiness-assessment', 'data-migration'],
    faq: [
      { q: 'Lakehouse or warehouse — which do we need?', a: 'Often both. We recommend based on your data volumes, skills and how the data will be used.' },
      { q: 'Can you improve our existing warehouse?', a: 'Yes. We can review, tune and remodel what you have, or plan a move to Fabric.' },
      { q: 'How long does a warehouse take?', a: 'A first business area is usually live in weeks, then we extend it area by area.' },
    ],
  },
  {
    slug: 'power-bi',
    label: 'Power BI & reporting',
    title: 'Power BI & enterprise reporting',
    icon: 'chart',
    summary: 'Dashboards people actually use, on a clean, governed model.',
    lede: 'Turn data into clear, trusted dashboards that managers open every day — built on a clean model and set up to scale.',
    problemTitle: 'Reports people trust and actually use.',
    problem: 'Too many reports, slow refreshes and numbers that never match. We rationalise your reporting, rebuild it on a shared semantic model and set up workspaces so it stays tidy as you grow.',
    items: [
      { title: 'Reports & dashboards', text: 'Executive, operational and self‑service reports designed for decisions.' },
      { title: 'Semantic model design', text: 'Shared measures and definitions, written once and reused everywhere.' },
      { title: 'Premium to Fabric', text: 'Move from Power BI Premium (P SKU) to the right Fabric capacity.' },
      { title: 'Performance tuning', text: 'Faster visuals and refreshes through better models and DAX.' },
      { title: 'Workspace governance', text: 'Clear workspaces, deployment pipelines and access rules.' },
      { title: 'Training', text: 'Hands‑on sessions so your analysts can build confidently.' },
    ],
    outcomes: ['Clearer insight for every team', 'Faster, more reliable refreshes', 'Fewer duplicate reports', 'Higher adoption across the business'],
    tools: ['Power BI', 'DAX', 'Fabric capacity', 'Deployment pipelines', 'Copilot in Power BI'],
    relatedOffers: ['data-migration', 'talk-to-your-data'],
    faq: [
      { q: 'Our Power BI Premium capacity is ending. Can you help?', a: 'Yes. We size the right Fabric capacity and move your workspaces with no reporting downtime.' },
      { q: 'Can you fix slow reports?', a: 'Usually. Most slowness comes from the model, not the visuals, and that is where we start.' },
      { q: 'Do you build reports or train our team?', a: 'Both. Most clients want a few key reports built properly, and their team trained to do the rest.' },
    ],
  },
  {
    slug: 'data-governance',
    label: 'Data governance & Purview',
    title: 'Data governance & Microsoft Purview',
    icon: 'shield',
    summary: 'Classify, protect and catalog data — before AI touches it.',
    lede: 'Know what data you have, who can see it and where it flows — so you can open it up to analytics and AI safely.',
    problemTitle: 'Governance that enables, not blocks.',
    problem: 'AI tools and Copilot will happily surface sensitive data to the wrong person. We set up Microsoft Purview and practical policies so data is labelled, protected and easy to find — without slowing teams down.',
    items: [
      { title: 'Classification & labels', text: 'Find and label sensitive data automatically with Purview.' },
      { title: 'Data catalog & lineage', text: 'See what data exists, where it came from and who owns it.' },
      { title: 'Access control', text: 'Role‑based and row‑level security that matches your organisation.' },
      { title: 'AI & Copilot readiness', text: 'Policies and protection so AI only sees what it should.' },
      { title: 'Data quality', text: 'Agreed rules and monitoring for your most important data.' },
      { title: 'Compliance reporting', text: 'Evidence for auditors and regulators, without the spreadsheets.' },
    ],
    outcomes: ['Sensitive data found and protected', 'Clear ownership of key data', 'Safer rollout of AI and Copilot', 'Faster answers for auditors'],
    tools: ['Microsoft Purview', 'Sensitivity labels', 'Fabric security', 'Microsoft Entra ID'],
    relatedOffers: ['fabric-readiness-assessment', 'talk-to-your-data'],
    faq: [
      { q: 'Do we need Purview to use Fabric?', a: 'No, but it makes governing Fabric much easier, and it is essential before wide AI use.' },
      { q: 'Will governance slow our teams down?', a: 'Not if it is set up well. The aim is to make the right data easy to find and safe to use.' },
      { q: 'We are in a regulated industry. Can you help?', a: 'Yes. We have worked with financial services and government data, and design for audit from the start.' },
    ],
  },
];
