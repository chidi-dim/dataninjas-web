// The four fixed-price offers. Each one becomes a page at /services/<slug>.
export type Offer = {
  slug: string;
  label: string;
  title: string;
  tag: string;
  duration: string;
  cta: string;
  summary: string;
  lede: string;
  price: string;
  priceNote: string;
  forWho: string[];
  deliverables: string[];
  steps: { when: string; title: string; text: string }[];
  faq: { q: string; a: string }[];
  featured?: boolean;
};

export const offers: Offer[] = [
  {
    slug: 'fabric-readiness-assessment',
    label: 'Readiness assessment',
    title: 'Fabric readiness assessment',
    tag: '2 weeks · start here',
    duration: '2 weeks',
    cta: 'Book the assessment',
    summary: 'We review your data estate, licences and reporting, then hand you a costed Fabric roadmap and capacity sizing.',
    lede: 'Know what Microsoft Fabric will cost, what to move first and what it will take — before you commit a budget.',
    price: 'From £5,000',
    priceNote: 'Fixed fee. Exact price confirmed after a free scoping call.',
    forWho: [
      'Your Power BI Premium, Synapse or SQL Server renewal is coming up',
      'Leadership wants an AI plan and you need the data foundation first',
      'You have started on Fabric and capacity costs keep creeping up',
    ],
    deliverables: [
      'Inventory of your data sources, reports and pipelines',
      'Capacity sizing and a monthly cost estimate',
      'Target architecture: lakehouse, warehouse, semantic models',
      'Prioritized roadmap with effort and quick wins',
      'Governance and security gaps, including Purview',
      'A readout session with your leadership',
    ],
    steps: [
      { when: 'Week 0', title: 'Kick‑off', text: 'Agree scope, get read access, meet stakeholders.' },
      { when: 'Week 1', title: 'Discovery', text: 'Workshops and a review of your estate and usage.' },
      { when: 'Week 2', title: 'Roadmap', text: 'Sizing, costs and plan, presented to your team.' },
    ],
    faq: [
      { q: 'How much access do you need?', a: 'Read‑only access to your Power BI and Azure admin views, plus a few hours with the people who own your key reports.' },
      { q: 'Do we have to choose Fabric afterwards?', a: 'No. If another platform fits better, we will say so. You keep the roadmap either way.' },
      { q: 'What if we are not on Microsoft today?', a: 'That is fine. We assess what you have and compare the cost and effort of moving.' },
    ],
  },
  {
    slug: 'data-migration',
    label: 'Data migration',
    title: 'Data migration',
    tag: '4–12 weeks',
    duration: '4–12 weeks',
    cta: 'Plan my migration',
    summary: 'Move from on‑prem SQL, legacy warehouses, Synapse or another cloud — to Fabric or wherever fits — with no reporting downtime.',
    lede: 'Move your data and reports off old platforms — onto Fabric or wherever fits — without breaking the reports people rely on.',
    price: 'From £25,000',
    priceNote: 'Fixed quote after a free scoping call, based on the size of your estate.',
    forWho: [
      'Your Power BI Premium (P SKU) capacity is ending',
      'You need to retire Synapse, on‑prem SQL Server or a legacy warehouse',
      'You are consolidating several clouds or tools into one platform',
    ],
    deliverables: [
      'Migration plan with a cut‑over date',
      'Pipelines rebuilt and tested, raw to gold',
      'Reports and models checked against the old numbers',
      'Capacity sized so running costs stay flat',
      'Run book and handover to your team',
      '30 days of support after go‑live',
    ],
    steps: [
      { when: 'Week 1', title: 'Plan', text: 'Inventory, priorities and a dated cut‑over plan.' },
      { when: 'Weeks 2–8', title: 'Build in parallel', text: 'Old and new run side by side while we rebuild.' },
      { when: 'Cut‑over', title: 'Switch', text: 'Numbers reconciled, users moved, old platform frozen.' },
      { when: '+30 days', title: 'Support', text: 'We stay on hand while your team settles in.' },
    ],
    faq: [
      { q: 'Will our reports go down?', a: 'No. Old and new run side by side until the numbers match, then we switch.' },
      { q: 'Can you migrate from non‑Microsoft platforms?', a: 'Yes — databases, warehouses and other clouds. Fabric is our specialism, not our only option.' },
      { q: 'How do you prove the numbers match?', a: 'We run reconciliation checks on key measures and share the results before cut‑over.' },
    ],
  },
  {
    slug: 'talk-to-your-data',
    label: 'Talk to your data',
    title: '“Talk to your data” pilot',
    tag: '6 weeks · most popular',
    duration: '6 weeks',
    cta: 'Start a pilot',
    summary: 'A governed Fabric data agent on one business area — sales, finance or operations — tested with real users and ready to roll out.',
    lede: 'Give managers an AI data agent that answers questions about sales, finance or operations in plain English — on your governed data, with your permissions.',
    price: 'From £15,000',
    priceNote: 'Fixed fee for one business area and a pilot group of users.',
    forWho: [
      'Business teams queue for simple reports',
      'You have Copilot and want it to know your numbers',
      'You need AI that respects who can see what',
    ],
    deliverables: [
      'One business area modelled and AI‑ready',
      'A Fabric data agent tuned with your terms and examples',
      'Sensitive data labelled and protected with Purview',
      'A test set of questions with signed‑off answers',
      'Access in Teams or Copilot for a pilot group',
      'Rollout plan and usage report',
    ],
    steps: [
      { when: 'Week 1', title: 'Pick the area', text: 'Choose the questions people ask most.' },
      { when: 'Weeks 2–3', title: 'Prepare the data', text: 'Clean model, clear definitions, access rules.' },
      { when: 'Weeks 4–5', title: 'Build and tune', text: 'Agent configured and tested against real questions.' },
      { when: 'Week 6', title: 'Pilot', text: 'Real users, real feedback, go / no‑go.' },
    ],
    faq: [
      { q: 'How accurate is it?', a: 'We agree a test set of real questions up front and measure the agent against it before anyone relies on it.' },
      { q: 'Do we need Fabric already?', a: 'No. If you are not on Fabric, the pilot includes setting up the part you need.' },
      { q: 'Who can see what?', a: 'The agent runs in your own Microsoft tenant and only reads data each user is already allowed to see.' },
    ],
    featured: true,
  },
  {
    slug: 'managed-fabric',
    label: 'Managed Fabric',
    title: 'Managed Fabric',
    tag: 'monthly',
    duration: 'Rolling monthly',
    cta: 'Talk about support',
    summary: 'We monitor pipelines, capacity and cost, fix failures and ship small improvements — your data team on call.',
    lede: 'Keep your data platform healthy without hiring a full team. We watch pipelines, capacity and costs, fix failures and keep improving.',
    price: 'From £2,500/month',
    priceNote: 'Rolling monthly. Scope and response times agreed up front.',
    forWho: [
      'Your data team is small and stretched',
      'Fabric is live but nobody really owns it',
      'Costs or failed refreshes keep surprising you',
    ],
    deliverables: [
      'Daily pipeline and refresh monitoring',
      'Failures fixed within agreed response times',
      'Monthly capacity and cost review',
      'Small improvements every month',
      'Security and access reviews',
      'A named senior engineer',
    ],
    steps: [
      { when: 'Weeks 1–2', title: 'Onboard', text: 'Access, alerts and a health check of what you have.' },
      { when: 'Daily', title: 'Monitor', text: 'Pipelines, refreshes and capacity watched.' },
      { when: 'Monthly', title: 'Improve', text: 'Agreed fixes and enhancements shipped.' },
      { when: 'Monthly', title: 'Report', text: 'Cost, health and what we did, in one page.' },
    ],
    faq: [
      { q: 'Is there a minimum term?', a: '[Your minimum term.]' },
      { q: 'Do you cover out‑of‑hours?', a: '[Your support hours and response times.]' },
      { q: 'Do you support more than Fabric?', a: 'Yes — Power BI and the wider Azure data services around it.' },
    ],
  },
];

export const otherServices = [
  { title: 'Power BI & dashboards', text: 'Reports people actually open, built on a clean semantic model.' },
  { title: 'Data governance with Purview', text: 'Classify, label and protect sensitive data before AI touches it.' },
  { title: 'Data engineering', text: 'Medallion pipelines, lakehouses and warehouses that refresh on time.' },
  { title: 'Analytics & ML', text: 'Forecasting and predictive models that feed real decisions.' },
  { title: 'Platform health checks', text: 'A fast review of an existing platform: cost, speed and risk.' },
  { title: 'Team training', text: 'Hands‑on Fabric and Power BI sessions for your analysts.' },
];
