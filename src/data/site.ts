// Edit this file to update company-wide details in one place.
export const site = {
  name: 'DataNinjas',
  legalName: 'Data Ninjas Consulting Ltd',
  companyNumber: '16876350',
  address: '71–75 Shelton Street, Covent Garden, London, WC2H 9JQ, United Kingdom',
  url: 'https://dataninjas.co',
  email: 'info@dataninjas.co',
  phone: '020 4634 4288', // Optional: the phone number to show, e.g. '+44 20 0000 0000'
  tagline: 'Data consultancy. Microsoft Fabric specialists.',
  description:
    'Data consultancy and Microsoft Fabric specialists. We migrate, model and govern data on any platform, and build AI data agents that answer questions in plain English.',
  // Booking: paste your Calendly or Cal.com link. Leave empty to show the built-in request form.
  bookingUrl: 'https://cal.com/team/dataninjas/discovery-call',
  // Forms: paste a Web3Forms access key (free, https://web3forms.com). Leave empty to fall back to email.
  web3formsKey: '4197cd8b-e8d0-422e-b0a3-354e41fe693d',
  linkedin: '', // Optional: company LinkedIn page URL
  x: 'https://x.com/dataninjasltd',
  // Client logos: put each file in /public/logos/ and set `logo`. Without a file the name shows as text.
  clients: [
    { name: 'Barclays', logo: '/logos/barclays.png', ratio: 2.44 },
    { name: 'Lloyds Bank', logo: '/logos/lloyds-bank.png', ratio: 1.85 },
    { name: 'GSK', logo: '/logos/gsk.png', ratio: 1.16 },
    { name: 'Unilever', logo: '/logos/unilever.png', ratio: 0.91 },
    { name: 'Rolls‑Royce SMR', logo: '/logos/rolls-royce-smr.png', ratio: 1.69 },
    { name: 'Air France', logo: '/logos/air-france.png', ratio: 11.43 },
    { name: 'NBCUniversal', logo: '/logos/nbcuniversal.png', ratio: 1.97 },
    { name: 'Discovery', logo: '/logos/discovery.png', ratio: 1.0 },
    { name: 'Virgin Money', logo: '/logos/virgin-money.png', ratio: 1.0 },
    { name: 'Mishcon de Reya', logo: '/logos/mishcon-de-reya.png', ratio: 8.05 },
    { name: 'Nuclear Decommissioning Authority', logo: '/logos/nda.png', ratio: 1.79 },
    { name: 'Morson Group', logo: '/logos/morson.png', ratio: 3.28 },
    { name: 'National Theatre', logo: '/logos/national-theatre.png', ratio: 2.35 },
    { name: 'Department of Health and Social Care', short: 'DHSC', logo: '/logos/dhsc.png', ratio: 1.23 },
    { name: 'Department for Transport', short: 'DfT', logo: '/logos/dft.png', ratio: 1.53 },
  ],
  // Add real credentials only once earned, e.g. 'Microsoft Certified: Fabric Analytics Engineer (DP‑600)'. Empty = hidden.
  credentials: [] as string[],
};

export const founders = [
  {
    name: 'Ashir Sajid',
    role: 'Co‑founder · Data strategy & delivery',
    bio: 'Ashir leads data strategy and programme delivery. As a principal consultant he has shaped data strategies, run complex delivery programmes and helped organisations including GSK adopt new data platforms and ways of working, keeping projects on track and stakeholders on side.',
    skills: ['Data strategy', 'Programme delivery', 'Data platforms', 'Business transformation'],
    linkedin: 'https://www.linkedin.com/in/ashirsajid',
    photo: '/team/ashir-sajid.jpg',
  },
  {
    name: 'Chidi Nlewedim',
    role: 'Co‑founder · Microsoft Fabric & data engineering',
    bio: 'Chidi designs and builds end‑to‑end data platforms, from capacity and licensing through pipelines, warehousing and dashboards to AI data agents. He currently leads data engineering on the National Theatre’s Microsoft Fabric platform, and brings deep experience across data engineering, analytics, data science and the Microsoft data stack.',
    skills: ['Microsoft Fabric', 'Data engineering', 'Power BI', 'AI agents'],
    linkedin: 'https://www.linkedin.com/in/chidinlewedim',
    photo: '/team/chidi-nlewedim.jpg',
  },
];
