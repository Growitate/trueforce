/**
 * ============================================================================
 * TRUEFORCE MANPOWER SOLUTIONS — EDITABLE SITE DATA (MINIMAL COPY EDITION)
 * ============================================================================
 * Look for "// PLACEHOLDER:" comments for values you should customise.
 */

export const BRAND = {
  name: 'Trueforce',
  subName: 'Manpower Solutions',
  fullName: 'Trueforce Manpower Solutions',
  tagline: 'Building Teams. Driving Success.',
  phoneDisplay: '+91 9090381920',
  phoneShort: '9090381920',
  phoneRaw: '+919090381920',
  whatsappNumber: '919090381920',
  whatsappUrl: 'https://wa.me/919090381920',
  whatsappDefaultMessage:
    'Hi Trueforce Manpower Solutions! I came across your website and would like to connect regarding your staffing and manpower services. Could you please assist me?',
  location: 'Odisha, India',
  serviceArea: 'Odisha & Pan-India',
  workingHours: 'Mon – Sat, 10:00 AM – 7:00 PM IST',
  email: 'hr@trueforcemanpowersolutions.in',
  emailDefaultSubject: 'Staffing & Manpower Enquiry — Trueforce Website',
  emailDefaultBody:
    'Hi Trueforce Manpower Solutions,\r\n\r\nI came across your website and would like to connect regarding your staffing and manpower services. Could you please assist me?\r\n\r\nBest regards,',
};

export function buildMailtoUrl({
  subject = BRAND.emailDefaultSubject,
  body = BRAND.emailDefaultBody,
} = {}) {
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (body) params.push(`body=${encodeURIComponent(body)}`);
  return `mailto:${BRAND.email}${params.length ? `?${params.join('&')}` : ''}`;
}

export function buildGmailUrl({
  subject = BRAND.emailDefaultSubject,
  body = BRAND.emailDefaultBody,
} = {}) {
  const cleanBody = body ? body.replace(/\r\n/g, '\n') : '';
  const parts = ['view=cm', 'fs=1', `to=${encodeURIComponent(BRAND.email)}`];
  if (subject) parts.push(`su=${encodeURIComponent(subject)}`);
  if (cleanBody) parts.push(`body=${encodeURIComponent(cleanBody)}`);
  return `https://mail.google.com/mail/?${parts.join('&')}`;
}

export function isLikelyTouchMobile() {
  if (typeof window === 'undefined' || typeof navigator === 'undefined') return false;
  const mobileUa = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini/i.test(navigator.userAgent);
  const coarseOnly =
    Boolean(window.matchMedia) &&
    window.matchMedia('(pointer: coarse)').matches &&
    !window.matchMedia('(any-pointer: fine)').matches;
  return mobileUa || coarseOnly;
}

export async function copyTextToClipboard(text) {
  if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below
    }
  }
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

export const TRUST_BADGES = [
  'Verified Workforce',
  'Quick Deployment',
  'Pan-Odisha Coverage',
];

/**
 * Floating Credibility Card (directly overlaps Hero and next section)
 */
export const HERO_TRUST_ITEMS = [
  {
    id: 'coverage',
    icon: 'MapPin',
    title: 'Pan-Odisha & India',
    subtitle: 'Bhubaneswar, Cuttack & nationwide.',
    isCounter: false,
  },
  {
    id: 'workforce',
    icon: 'Users',
    title: 'Skilled & Unskilled',
    subtitle: 'Vetted industrial & corporate staff.',
    isCounter: false,
  },
  {
    id: 'deployment',
    icon: 'Zap',
    title: 'Quick Deployment',
    subtitle: 'Teams ready when you are.',
    isCounter: false,
  },
  {
    id: 'placed',
    icon: 'Award',
    // PLACEHOLDER: Update target count and label with your verified placement figure
    countTarget: 500,
    countSuffix: '+',
    title: 'Workers Placed',
    subtitle: 'Active employer partnerships.',
    isCounter: true,
  },
];

/**
 * Six Core Manpower Categories ("Who We Supply" on Home & full breakdown on Services)
 * Arranged cleanly: Corporate & Growth (Row 1) + Hospitality, Facility & Operations (Row 2)
 */
export const SERVICES = [
  {
    id: 'office-staff',
    slug: 'office-staff',
    title: 'Office Staff',
    shortTitle: 'Office Staff',
    tag: 'Admin & support',
    icon: 'Briefcase',
    image: '/images/cat-office.webp?v=3',
    imagePosition: 'object-center',
    imageAlt: 'Trueforce corporate office administration and accounts staff working at a modern workstation',
    shortDesc: 'Reliable admin, accounts, and back-office specialists who keep operations moving.',
    fullDesc:
      'Computer-literate administrative and accounts personnel screened for workplace accuracy and speed.',
    scope: [
      'Office administrators & executive assistants',
      'Accounts, billing & Tally / ERP operators',
      'Data entry, dispatch & HR support',
    ],
    salaryLabel: 'Attractive Salary Packages',
    theme: 'dark',
  },
  {
    id: 'marketing-sales',
    slug: 'marketing-sales',
    title: 'Marketing & Sales',
    shortTitle: 'Marketing & Sales',
    tag: 'Growth driven',
    icon: 'TrendingUp',
    image: '/images/cat-marketing.webp',
    imagePosition: 'object-center',
    imageAlt: 'Trueforce marketing and sales professionals collaborating around a laptop to drive business growth',
    shortDesc: 'Result-oriented sales executives, promoters, and marketing staff who accelerate growth.',
    fullDesc:
      'Articulate, target-driven sales and marketing talent screened for client acquisition, brand activations, and territory expansion.',
    scope: [
      'Field sales executives & business development staff',
      'Brand promoters, retail demos & lead generation teams',
      'Tele-sales, client follow-up & territory coordinators',
    ],
    salaryLabel: 'Attractive Salary Packages',
    theme: 'light',
  },
  {
    id: 'management-staff',
    slug: 'management-staff',
    title: 'Management Staff',
    shortTitle: 'Management',
    tag: 'Leadership hiring',
    icon: 'Crown',
    image: '/images/cat-management.webp?v=2',
    imagePosition: 'object-[58%_center]',
    imageAlt: 'Sales and marketing management leader presenting performance charts in a boardroom',
    shortDesc: 'Experienced supervisors and managers who lead teams with clear accountability.',
    fullDesc:
      'Targeted recruitment for middle and senior operations leaders who bring rigour from day one.',
    scope: [
      'Operations managers & plant supervisors',
      'Site engineers & supply-chain leads',
      'Branch managers & executive shortlists',
    ],
    salaryLabel: 'Attractive Salary Packages',
    theme: 'dark',
  },
  {
    id: 'service-staff',
    slug: 'service-staff',
    title: 'Service Staff',
    shortTitle: 'Service Staff',
    tag: 'Front-line ready',
    icon: 'ConciergeBell',
    image: '/images/cat-service.webp?v=3',
    imagePosition: 'object-top',
    imageAlt: 'Polished Trueforce front-desk and hospitality service staff welcoming guests at a corporate lobby',
    shortDesc: 'Verified hospitality, front-desk, and guest relations staff trained for daily excellence.',
    fullDesc:
      'Uniformed, background-verified front-line teams for offices, hotels, hospitals, and retail facilities.',
    scope: [
      'Receptionists, concierges & guest relations',
      'Front-desk & visitor management coordinators',
      'Retail associates & shift-ready backup cover',
    ],
    salaryLabel: 'Attractive Salary Packages',
    theme: 'light',
  },
  {
    id: 'housekeeping',
    slug: 'housekeeping',
    title: 'Housekeeping',
    shortTitle: 'Housekeeping',
    tag: 'Clean & hygienic',
    icon: 'Sparkles',
    image: '/images/cat-housekeeping.webp',
    imagePosition: 'object-center',
    imageAlt: 'Uniformed Trueforce housekeeping staff cleaning and maintaining a modern corporate and hospitality facility',
    shortDesc: 'Trained, uniformed housekeeping and sanitation crews keeping spaces spotless every day.',
    fullDesc:
      'Reliable, background-verified housekeeping and facility care teams for offices, hotels, hospitals, and residential complexes.',
    scope: [
      'Daily office, hotel & hospital housekeeping crews',
      'Deep cleaning, sanitisation & pantry upkeep',
      'Shift-managed supervisors & backup staff coverage',
    ],
    salaryLabel: 'Attractive Salary Packages',
    theme: 'dark',
  },
  {
    id: 'labour',
    slug: 'labour',
    title: 'Labour (Skilled & Unskilled)',
    shortTitle: 'Labour',
    tag: 'Skilled & unskilled',
    icon: 'HardHat',
    image: '/images/cat-labour.webp',
    imagePosition: 'object-top',
    imageAlt: 'Skilled industrial technicians and workforce personnel in safety helmets and protective gear',
    shortDesc: 'Safety-briefed technicians, operators, and warehouse crews mobilised at scale.',
    fullDesc:
      'Dependable industrial and project manpower for plants, warehouses, and infrastructure sites.',
    scope: [
      'Electricians, welders, fitters & operators',
      'Warehouse pickers, packers & loaders',
      'Bulk crews for projects & plant shifts',
    ],
    salaryLabel: 'Attractive Salary Packages',
    theme: 'light',
  },
];

/**
 * Why Choose Trueforce — 6 Bento Grid Tiles (tile #1 is the navy/gold visual anchor)
 */
export const WHY_CHOOSE_TILES = [
  {
    id: 'verified',
    icon: 'ShieldCheck',
    title: 'Verified Candidates',
    description:
      'Every worker is ID-checked, background-screened, and skill-assessed before stepping onto your floor.',
    anchor: true,
    badge: '100% Vetted',
  },
  {
    id: 'rapid',
    icon: 'Timer',
    title: 'Rapid Turnaround',
    description: 'Vetted shortlists across Odisha delivered in days, not months.',
    anchor: false,
  },
  {
    id: 'compliance',
    icon: 'FileCheck2',
    title: 'Compliance-Ready',
    description: 'Clean documentation aligned with PF, ESIC, and labour norms.',
    anchor: false,
  },
  {
    id: 'scalable',
    icon: 'Layers',
    title: 'Scalable Teams',
    description: 'Scale seamlessly from a single hire to 100+ site staff.',
    anchor: false,
  },
  {
    id: 'pricing',
    icon: 'BadgeIndianRupee',
    title: 'Transparent Pricing',
    description: 'Clear monthly billing with zero hidden agency charges.',
    anchor: false,
  },
  {
    id: 'support',
    icon: 'Headset',
    title: 'Dedicated Support',
    description: 'One responsive coordinator for onboarding, attendance, and fast replacements.',
    anchor: false,
  },
];

/**
 * 4-Step Hiring Process ("How It Works")
 */
export const PROCESS_STEPS = [
  {
    step: '01',
    icon: 'ClipboardList',
    title: 'Share Requirement',
    description: 'Tell us your roles, headcount, and location.',
  },
  {
    step: '02',
    icon: 'SearchCheck',
    title: 'Source & Screen',
    description: 'We verify IDs, skills, and work history.',
  },
  {
    step: '03',
    icon: 'UserCheck',
    title: 'Interview / Shortlist',
    description: 'Approve curated profiles ready to join.',
  },
  {
    step: '04',
    icon: 'Rocket',
    title: 'Deploy & Support',
    description: 'On-time onboarding with replacement cover.',
  },
];

/**
 * Home Page Pricing Teaser — 3 Cards linking to Services & Contact
 */
export const PRICING_TEASER = [
  {
    id: 'labour-service',
    tier: 'Front-Line & Labour',
    subtitle: 'Service Staff & Industrial Crew',
    // PLACEHOLDER: Replace with your actual starting monthly price
    startingPrice: '₹12,500',
    period: '/ month',
    featured: false,
    highlights: ['ID & background verified', 'Shift-ready attendance', 'Fast replacement cover'],
    targetService: 'Labour (Skilled & Unskilled)',
  },
  {
    id: 'office-admin',
    tier: 'Office & Admin',
    subtitle: 'Accounts & Back-Office Staff',
    // PLACEHOLDER: Replace with your actual starting monthly price
    startingPrice: '₹18,000',
    period: '/ month',
    featured: true,
    highlights: ['Skill-tested professionals', 'Dedicated coordinator', 'Compliance-ready payroll'],
    targetService: 'Office Staff',
  },
  {
    id: 'management-bulk',
    tier: 'Management & Bulk',
    subtitle: 'Supervisors & Outsourcing',
    // PLACEHOLDER: Replace with your actual starting monthly price
    startingPrice: '₹35,000',
    period: '/ month',
    featured: false,
    highlights: ['Targeted leadership search', 'Volume rates for 20+ staff', 'Full SLA coverage'],
    targetService: 'Management Staff',
  },
];

/**
 * 8 Clearly Named Placeholder Client Logo Slots
 * CLIENT EDIT: Replace each logo name/mark with real client logos.
 */
export const CLIENT_LOGOS = [
  { id: 'client-1', name: 'Kalinga Steelworks', sector: 'Manufacturing', accent: '#2C4A6E' },
  { id: 'client-2', name: 'Utkal Logistics Hub', sector: 'Supply Chain', accent: '#B58926' },
  { id: 'client-3', name: 'Eastern Infra Corp', sector: 'Infrastructure', accent: '#1F5C5B' },
  { id: 'client-4', name: 'Bhubaneswar Grand', sector: 'Hospitality', accent: '#9A6F0C' },
  { id: 'client-5', name: 'Mahanadi PowerGrid', sector: 'Energy', accent: '#2C4A6E' },
  { id: 'client-6', name: 'Odisha MedCare', sector: 'Healthcare', accent: '#8F3A4B' },
  { id: 'client-7', name: 'Apex Retail Parks', sector: 'Commercial', accent: '#3B4C73' },
  { id: 'client-8', name: 'Deccan AgroTech', sector: 'Processing', accent: '#2E6648' },
];

/**
 * About Page Content
 */
export const ABOUT_CONTENT = {
  story:
    'Founded with a clear mission, Trueforce Manpower Solutions was created to raise the standard of excellence in the industry. What began as a passion for solving real problems has grown into a trusted destination for clients seeking quality, innovation, and long-term partnership.',
  mission:
    'To empower our clients by delivering premier, dependable, and transformative solutions that create lasting value.',
  vision:
    'To become the leading and most trusted authority in our field, known for innovation, integrity, and relentless customer satisfaction.',
  values: [
    {
      id: 'integrity',
      icon: 'Scale',
      title: 'Integrity',
      description: 'Ethical recruitment and transparent commitments.',
    },
    {
      id: 'reliability',
      icon: 'ShieldCheck',
      title: 'Reliability',
      description: 'On-time deployment with dependable backup support.',
    },
    {
      id: 'quality',
      icon: 'Award',
      title: 'Quality',
      description: 'Thorough ID and skill vetting on every placement.',
    },
    {
      id: 'partnership',
      icon: 'Handshake',
      title: 'Long-term Partnership',
      description: 'Growing alongside your operational workforce needs.',
    },
  ],
  // PLACEHOLDER: Update these four statistics with your verified company numbers
  stats: [
    { id: 'workers', value: 500, suffix: '+', label: 'Workers Placed' },
    { id: 'clients', value: 45, suffix: '+', label: 'Business Clients' },
    { id: 'turnaround', value: 72, suffix: ' hrs', label: 'Shortlist Turnaround' },
    { id: 'retention', value: 94, suffix: '%', label: 'Client Renewal' },
  ],
};

/**
 * Engagement Models on Services Page
 */
export const ENGAGEMENT_MODELS = [
  {
    id: 'permanent',
    icon: 'UserPlus',
    title: 'Permanent Recruitment',
    badge: 'Direct Payroll',
    description: 'End-to-end hiring for full-time Office and Management roles on your payroll.',
  },
  {
    id: 'contract',
    icon: 'FileSignature',
    title: 'Contract Staffing',
    badge: 'Flexible Tenure',
    description: 'Fixed-term teams on Trueforce payroll with compliance and replacement cover.',
  },
  {
    id: 'bulk',
    icon: 'Factory',
    title: 'Bulk Outsourcing',
    badge: '20+ Headcount',
    description: 'Turnkey workforce mobilisation for plants, warehouses, and large facilities.',
  },
];

/**
 * Employer FAQs (Services & Contact Page)
 */
export const FAQS = [
  {
    question: 'How fast can Trueforce deploy manpower?',
    answer:
      'Verified shortlists are shared within 48–72 hours across Odisha, with full mobilisation in 3–7 working days depending on headcount.',
  },
  {
    question: 'Which regions do you cover?',
    answer:
      'We operate across Bhubaneswar, Cuttack, Rourkela, Sambalpur, Paradip, Angul, and Pan-India project locations.',
  },
  {
    question: 'Are candidates verified and compliance-ready?',
    answer:
      'Yes. Every worker is ID-checked and skill-screened, with PF, ESIC, and attendance documentation supported for contract teams.',
  },
  {
    question: 'What is your replacement policy?',
    answer:
      'If a candidate exits or is not the right fit within the agreed period, we arrange a priority replacement at no extra sourcing fee.',
  },
  {
    question: 'How is pricing structured?',
    answer:
      'Pricing depends on role, skill level, headcount, and duration. Send your brief below for an itemised quote within 24 hours.',
  },
];
