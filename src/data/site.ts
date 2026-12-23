// Central content and settings for the DeepTek site.
// Edit copy here rather than inside page templates where possible.

export const site = {
  name: 'DeepTek',
  // Registered company name, shown in the footer and structured data.
  legalName: 'DeepTek Innovations FZC LLC',
  tagline: 'AI automation, digital marketing, creative media and IT solutions for businesses across the GCC.',
  description:
    'DeepTek (DeepTek Innovations FZC LLC) is a UAE company for AI automation, digital marketing, creative media and IT for businesses across the UAE and GCC.',
  // Production origin. Comes from the SITE_URL build setting (see
  // astro.config.mjs), so switching between deeptek.ae and deeptek.com is one
  // environment variable: canonicals, hreflang, schema, sitemap, robots.txt
  // and llms.txt all follow it.
  // Year the company was founded (owner, 2026-12-23).
  foundingDate: '2026',
  // Tells search and AI answers which DeepTek this is (shown in the company
  // schema, llms.txt and the /about/facts/ page). Keep in step with that page.
  disambiguation:
    'DeepTek (DeepTek Innovations FZC LLC, www.deeptek.ae) is a technology and marketing company in Ajman, UAE, with four divisions: AI Automation, Digital Marketing, Creative Media and End-to-end IT Solutions. It is not related to DeepTek AI (deeptek.ai), a medical imaging company in Pune, India, or to DEEPTECH Solutions (deep-tech.ae) in Dubai.',
  url: String(import.meta.env.SITE ?? 'https://www.deeptek.ae').replace(/\/$/, ''),
  email: 'info@deeptek.ae',
  phone: {
    display: '+971 50 396 1050',
    tel: '+971503961050',
  },
  // WhatsApp number in international format without + or spaces.
  whatsapp: '971503961050',
  location: 'United Arab Emirates',
  // Fill in once the trade licence is issued; empty values are hidden.
  licence: {
    number: '',
    authority: '', // e.g. the free zone authority that issued the licence
  },
  // Office address (owner, 2026-12-05). Shown in the footer, the mobile menu,
  // the contact page and the search markup.
  address: 'Office 445, 26th Floor, Amber Gem Tower, Sheikh Khalifa Street, Ajman, UAE',
  addressParts: {
    street: 'Office 445, 26th Floor, Amber Gem Tower, Sheikh Khalifa Street',
    city: 'Ajman',
    region: 'Ajman',
    country: 'AE',
  },
  mapUrl: 'https://maps.google.com/?q=Amber+Gem+Tower+Ajman',
  // Opening hours (owner, 2026-12-12): Monday to Saturday 9 AM to 7 PM,
  // Sunday closed (not written on the site, owner 2026-12-13). Shown in the footer, the mobile menu, the contact page,
  // llms.txt and the search markup. Keep in step with Google Business Profile
  // and Apple Business Connect.
  hours: {
    display: 'Mon to Sat, 9 AM to 7 PM',
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '09:00',
    closes: '19:00',
  },
  locale: 'en_AE',
  social: {
    // Full profile URLs. Empty ones are hidden everywhere (footer, contact
    // page and search markup), so fill in only the accounts that exist.
    Instagram: 'https://www.instagram.com/deeptek.digital/',
    Facebook: 'https://www.facebook.com/Deeptek.digital',
    X: '',
    LinkedIn: 'https://www.linkedin.com/company/deeptek-innovations/',
    TikTok: '',
    YouTube: '',
  },
  // Second set of profiles for the DeepTek Dev brand. When any is filled in,
  // both sets are shown with a small caption each.
  socialDev: {
    Instagram: 'https://www.instagram.com/deeptek_dev/',
    Facebook: 'https://www.facebook.com/Deeptek.dev',
    X: 'https://x.com/DeepTek_ae',
    LinkedIn: '',
    TikTok: '',
    YouTube: '',
  },
  // Google Analytics 4 Measurement ID (G-XXXXXXXXXX). Empty = no GA4, no
  // cookie notice. When set, GA4 loads only after the visitor accepts the
  // cookie notice (src/components/ConsentBanner.astro, src/scripts/analytics.ts).
  ga4: 'G-Q3HV0X1F6T' as string,
} as const;

export const nav = [
  { href: '/solutions/', label: 'Solutions' },
  { href: '/work/', label: 'Projects' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
] as const;

export type Service = {
  id: string;
  pillar: string;
  title: string;
  summary: string;
  /** Main service page under /solutions/ the card title links to. */
  slug: string;
  /** Each point links to its own service page under /solutions/. */
  points: { label: string; slug: string }[];
};

/** The six service cards on Home, in division order:
    AI Automation, Digital Marketing, Creative Media, End-to-end IT Solutions. */
export const services: Service[] = [
  {
    id: 'automation',
    pillar: 'AI Automation',
    title: 'AI automation and assistants',
    summary:
      'AI agents, chatbots and WhatsApp automations that answer customers, capture leads and take repetitive work off your team.',
    slug: 'ai-automation',
    points: [
      { label: 'AI agents and chatbots', slug: 'ai-agents' },
      { label: 'WhatsApp automation', slug: 'whatsapp-automation' },
      { label: 'Workflow automation', slug: 'ai-automation' },
    ],
  },
  {
    id: 'social',
    pillar: 'Digital Marketing',
    title: 'Social media management',
    summary:
      'Monthly content planned, designed and published for you in English and Arabic, with comments and messages looked after.',
    slug: 'social-media',
    points: [
      { label: 'Content calendar and posting', slug: 'social-media' },
      { label: 'Reels and short video', slug: 'video-production' },
      { label: 'Monthly report', slug: 'digital-marketing' },
    ],
  },
  {
    id: 'growth',
    pillar: 'Digital Marketing',
    title: 'Ads, SEO and Google Maps',
    summary:
      'Get found by people already searching for what you sell, with tracking that shows which calls and messages each campaign brings.',
    slug: 'digital-marketing',
    points: [
      { label: 'Google and Meta ads', slug: 'paid-ads' },
      { label: 'SEO and Google Maps', slug: 'seo' },
      { label: 'Tracking and reporting', slug: 'digital-marketing' },
    ],
  },
  {
    id: 'creative',
    pillar: 'Creative Media',
    title: 'Branding and creative media',
    summary:
      'A logo and look people remember, and the designs, photos and videos that keep your brand consistent everywhere.',
    slug: 'creative-media',
    points: [
      { label: 'Branding and logo design', slug: 'branding' },
      { label: 'Graphic design', slug: 'graphic-design' },
      { label: 'Photography and video', slug: 'photography' },
    ],
  },
  {
    id: 'web',
    pillar: 'End-to-end IT Solutions',
    title: 'Websites, apps and ordering',
    summary:
      'Fast bilingual websites, mobile apps and QR menu and ordering systems for cafes and restaurants, built and looked after by us.',
    slug: 'websites',
    points: [
      { label: 'Websites', slug: 'websites' },
      { label: 'Mobile apps', slug: 'mobile-apps' },
      { label: 'Cafe and restaurant ordering', slug: 'restaurant-ordering' },
    ],
  },
  {
    id: 'it',
    pillar: 'End-to-end IT Solutions',
    title: 'IT support, cloud and security',
    summary:
      'Devices, networks, Microsoft 365 or Google Workspace, backups and security set up properly, documented and supported.',
    slug: 'it-support',
    points: [
      { label: 'IT support and setup', slug: 'it-support' },
      { label: 'Cloud and email', slug: 'it-support' },
      { label: 'Backups and security', slug: 'it-support' },
    ],
  },
];

export const pillars = [
  {
    id: 'ai',
    index: '01',
    title: 'AI Automation',
    lead: 'Hand the repetitive work to software and give your team their time back.',
    body: 'We find the tasks that eat your team’s week, then automate them with proven tools and AI models. Every automation is tested, monitored and designed so a person can review important decisions.',
    offerings: [
      'Process review and automation roadmap',
      'Lead capture, routing and follow-up',
      'Document and invoice processing',
      'AI assistants for websites and WhatsApp',
      'Internal knowledge assistants',
      'Automated reporting',
      'CRM and ERP integrations',
    ],
    outcomes: ['Hours saved every week', 'Faster response to customers', 'Fewer manual errors'],
  },
  {
    id: 'marketing',
    index: '02',
    title: 'Digital Marketing',
    lead: 'Marketing measured by enquiries and revenue, not just reach.',
    body: 'We build the foundations first: a site that converts, clean tracking and a clear message. Then we grow traffic through search, paid campaigns and content, and report on what is working every month.',
    offerings: [
      'Brand messaging and positioning',
      'Technical, on-page and local SEO',
      'Google Ads and Meta Ads management',
      'Social media and content production',
      'Email marketing and automation',
      'Analytics, tracking and dashboards',
      'Landing page and conversion optimisation',
    ],
    outcomes: ['More qualified enquiries', 'Lower cost per lead', 'Reporting tied to business goals'],
  },
  {
    id: 'creative',
    index: '03',
    title: 'Creative Media',
    lead: 'A brand people recognise, and content that keeps it visible.',
    body: 'We design logos and visual identities, then produce the content that carries them: social posts, Reels, product photos, video, print and AI visuals, in English and Arabic. One accountable team, managed by DeepTek, keeps everything consistent.',
    offerings: [
      'Brand strategy, naming and positioning',
      'Logo design and visual identity',
      'Graphic design for print and digital',
      'Social media content and Reels',
      'Product, food and corporate photography',
      'Video production and motion graphics',
      'AI product visuals and AI video',
    ],
    outcomes: ['A consistent, recognisable brand', 'Content ready to publish every week', 'Files and rights you own'],
  },
  {
    id: 'it',
    index: '04',
    title: 'End-to-end IT Solutions',
    lead: 'Dependable technology that your team does not have to think about.',
    body: 'We design, set up and look after the systems a growing company runs on, from laptops and email to cloud hosting, websites and custom software. Everything is documented, secured and handed over in plain language.',
    offerings: [
      'IT setup for new offices and remote teams',
      'Microsoft 365 and Google Workspace administration',
      'Cloud hosting and migration',
      'Websites, web apps and customer portals',
      'Systems integration and APIs',
      'Security baselines, backups and access control',
      'Ongoing managed support',
    ],
    outcomes: ['Fewer outages and support tickets', 'Clear ownership of accounts and data', 'Systems ready to scale'],
  },
] as const;

export const process = [
  {
    step: '01',
    title: 'Understand',
    body: 'We start with a short discovery: your goals, your current tools and where time or money is being lost. You get a written summary, whether or not we work together.',
  },
  {
    step: '02',
    title: 'Plan',
    body: 'We propose a scoped plan with clear deliverables, timelines and a fixed or capped price. No long contracts to get started.',
  },
  {
    step: '03',
    title: 'Build',
    body: 'We deliver in short stages so you see progress early. Each stage is reviewed with you before we move on.',
  },
  {
    step: '04',
    title: 'Run and improve',
    body: 'After launch we support, measure and refine. Monthly reports show what changed and what we recommend next.',
  },
] as const;

export type WorkCategory = {
  id: string;
  title: string;
  lead: string;
};

// Sections on the Work page, in display order.
export const workCategories: WorkCategory[] = [
  {
    id: 'websites',
    title: 'Websites for brands and businesses',
    lead: 'Fast, bilingual, responsive websites that look right on every screen and turn visitors into enquiries.',
  },
  {
    id: 'saas',
    title: 'SaaS products',
    lead: 'Subscription software designed, built and hosted for scale, from first prototype to paying customers.',
  },
  {
    id: 'hr-operations',
    title: 'HR and operations',
    lead: 'Internal tools that take the paperwork out of hiring, onboarding, approvals and reporting.',
  },
  {
    id: 'marketing',
    title: 'Digital marketing campaigns',
    lead: 'Search, social and paid campaigns planned around revenue and measured honestly.',
  },
  {
    id: 'ai-it',
    title: 'AI automation and IT',
    lead: 'Reliable infrastructure and practical automation that save time every week.',
  },
];

export type Project = {
  slug: string;
  category: WorkCategory['id'];
  title: string;
  sector: string;
  services: string[];
  summary: string;
  outcome: string;
  scene: 'website' | 'saas' | 'hr' | 'campaign' | 'inbox' | 'fleet' | 'growth' | 'flow' | 'social' | 'local';
};

// Sample engagements that illustrate the kind of work DeepTek does.
// Replace with real client case studies (with permission) as projects launch.
export const projects: Project[] = [
  {
    slug: 'hospitality-website',
    category: 'websites',
    title: 'A bilingual brand website for a hospitality group',
    sector: 'Hospitality',
    services: ['Web', 'Branding'],
    summary:
      'Three restaurants and a cafe sharing an outdated site that was slow on phones and only in English.',
    outcome:
      'One responsive Arabic and English site with menus, locations and table booking, loading in under a second on mobile.',
    scene: 'website',
  },
  {
    slug: 'salon-saas',
    category: 'saas',
    title: 'Booking software for salons and spas',
    sector: 'Beauty and wellness',
    services: ['SaaS', 'Product design'],
    summary:
      'A founder with a salon booking idea, a list of interested owners and no product or technical team.',
    outcome:
      'A subscription platform with online booking, staff calendars, payments and reminders, launched in stages.',
    scene: 'saas',
  },
  {
    slug: 'hr-onboarding',
    category: 'hr-operations',
    title: 'Hiring and onboarding in one place',
    sector: 'Retail',
    services: ['HR systems', 'Automation'],
    summary:
      'A retailer hiring every month, tracking contracts, visas and equipment across email threads and spreadsheets.',
    outcome:
      'An onboarding portal with checklists, document tracking and leave approvals, so nothing is missed on day one.',
    scene: 'hr',
  },
  {
    slug: 'finance-reporting',
    category: 'hr-operations',
    title: 'Month-end reporting without the spreadsheets',
    sector: 'Professional services',
    services: ['AI Automation', 'Data'],
    summary: 'A finance team spending three days a month copying figures between systems.',
    outcome: 'Automated data collection and a live dashboard, with exceptions flagged for review.',
    scene: 'flow',
  },
  {
    slug: 'realestate-growth',
    category: 'marketing',
    title: 'Search-led growth for a property brokerage',
    sector: 'Real estate',
    services: ['Digital Marketing', 'Web'],
    summary:
      'A brokerage relying on listing portals, paying more each quarter for leads it did not own.',
    outcome: 'A fast bilingual site, local SEO and tracked campaigns that bring enquiries directly.',
    scene: 'growth',
  },
  {
    slug: 'ramadan-campaign',
    category: 'marketing',
    title: 'A seasonal campaign for a retail brand',
    sector: 'Retail and e-commerce',
    services: ['Paid social', 'Content'],
    summary:
      'A fashion retailer whose seasonal promotions relied on discounts, with no clear view of which ads paid back.',
    outcome:
      'A planned Ramadan campaign across Meta and Google with bilingual creative, tracked from ad to sale.',
    scene: 'campaign',
  },
  {
    slug: 'cafe-social-ads',
    category: 'marketing',
    title: 'Social media ads and content for a cafe',
    sector: 'Cafes and restaurants',
    services: ['Meta Ads', 'Social media management', 'Content'],
    summary:
      'A cafe posting on Instagram when someone had time, boosting posts at random, with no plan and no idea which posts brought customers in.',
    outcome:
      'A weekly content calendar of Reels, carousels and Stories, paid ads aimed at people nearby with a Send message button to WhatsApp, and one simple monthly report on reach, engagement and chats.',
    scene: 'social',
  },
  {
    slug: 'cafe-local-profile',
    category: 'marketing',
    title: 'Getting found on Google Maps',
    sector: 'Cafes and restaurants',
    services: ['Google Business Profile', 'Local SEO'],
    summary:
      'A cafe with wrong opening hours on Maps, a handful of old photos and reviews that nobody replied to.',
    outcome:
      'A complete Google Business Profile with correct hours, fresh photos, weekly updates and review replies, plus a monthly view of calls, directions and searches.',
    scene: 'local',
  },
  {
    slug: 'clinic-automation',
    category: 'ai-it',
    title: 'Patient enquiries, answered in minutes',
    sector: 'Healthcare',
    services: ['AI Automation', 'Web'],
    summary:
      'A multi-branch clinic receiving enquiries across web, phone and WhatsApp, with no single place to track them.',
    outcome: 'One inbox, automatic triage and booking links sent instantly, with staff approving every reply.',
    scene: 'inbox',
  },
  {
    slug: 'trading-it',
    category: 'ai-it',
    title: 'IT foundations for a growing trading company',
    sector: 'Trade and logistics',
    services: ['IT Solutions', 'Security'],
    summary:
      'A team of forty working from shared passwords, personal email accounts and an unmanaged office network.',
    outcome: 'Managed devices, company accounts with multi-factor sign-in, daily backups and a documented setup.',
    scene: 'fleet',
  },
];

/** Business types we serve, shown on /work/. Small businesses first: they are most of our clients. */
export const industries = [
  { name: 'Restaurants and cafes', examples: 'Cafes, restaurants, cloud kitchens, bakeries', does: 'Menu websites, online ordering, Google Maps and delivery app listings, Instagram ads, WhatsApp reservations.' },
  { name: 'Retail shops', examples: 'Boutiques, electronics, perfumes, supermarkets', does: 'Online stores, POS and stock setup, WhatsApp catalogues, local search and seasonal sale campaigns.' },
  { name: 'Salons, spas and beauty', examples: 'Salons, barbers, spas, beauty clinics', does: 'Online booking, automatic reminders, loyalty offers and social media content.' },
  { name: 'Clinics and healthcare', examples: 'Clinics, dental, physio, pharmacies', does: 'Appointment booking, patient reminders, secure IT and reviews on Google.' },
  { name: 'Real estate', examples: 'Brokers, developers, property managers', does: 'Listing websites, lead capture, CRM follow-ups and property ad campaigns.' },
  { name: 'Trading and logistics', examples: 'General trading, freight, warehouses', does: 'Order and invoice automation, fleet tracking dashboards and office IT.' },
  { name: 'Hotels and holiday homes', examples: 'Hotels, holiday homes, tour operators', does: 'Direct booking websites, guest messaging and multilingual marketing.' },
  { name: 'Construction and contracting', examples: 'Contractors, fit-out, maintenance', does: 'Project portfolios, quote request forms, site reporting apps and office networks.' },
  { name: 'Education and training', examples: 'Training centres, nurseries, tutors', does: 'Course websites, enrolment forms, online payments and parent updates.' },
  { name: 'Gyms and fitness', examples: 'Gyms, studios, personal trainers', does: 'Membership sign-up, class booking, renewal reminders and social campaigns.' },
  { name: 'Professional services', examples: 'Law firms, accountants, consultants', does: 'Professional websites, secure email and file sharing, client intake automation.' },
  { name: 'Car services and rentals', examples: 'Garages, car rentals, detailing', does: 'Booking and quote forms, service reminders, Google Ads and fleet records.' },
] as const;

export const values = [
  {
    title: 'Clarity',
    body: 'Plain language, written scopes and fixed prices wherever possible. You always know what you are paying for.',
  },
  {
    title: 'Ownership',
    body: 'Your accounts, your data and your code stay in your name. We document everything and hand it over.',
  },
  {
    title: 'Security by default',
    body: 'Multi-factor sign-in, least-privilege access and backups are part of every setup, not an upsell.',
  },
  {
    title: 'Measured results',
    body: 'We agree on what success looks like before we start, and report against it honestly.',
  },
] as const;

export const faqs = [
  {
    q: 'Do you work with small businesses and startups?',
    a: 'Yes. Many of our services are designed for companies setting up or scaling in the UAE and across the GCC. We scope work in small stages so you can start with what matters most.',
  },
  {
    q: 'Can you work in Arabic as well as English?',
    a: 'Yes. We can deliver bilingual websites and content, including right-to-left layouts.',
  },
  {
    q: 'How is pricing structured?',
    a: 'Projects are quoted at a fixed or capped price after a free discovery call. Ongoing support and marketing are billed monthly with no long lock-in.',
  },
  {
    q: 'Is AI automation safe for customer data?',
    a: 'We choose tools that meet your data requirements, keep sensitive data out of public models where needed, and design automations so a person approves important actions.',
  },
  {
    q: 'Do you work with businesses outside the UAE?',
    a: 'Yes. Most of our work can be done remotely, so we support businesses in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman as well as the UAE.',
  },
  {
    q: 'What kinds of businesses do you work with?',
    a: 'Mostly small and growing businesses: restaurants and cafes, retail shops, clinics, salons, real estate, logistics, professional services and more. If your business is not listed, we can still help.',
  },
  {
    q: 'How long does a project take?',
    a: 'It depends on the scope. A simple website or a first automation usually takes a few weeks. Larger systems are delivered in stages, so you see working results early instead of waiting for one big launch.',
  },
  {
    q: 'Can you work with the tools we already use?',
    a: 'Yes. Where possible we connect and improve what you already pay for, such as Microsoft 365, Google Workspace, your accounting software or WhatsApp Business, rather than replacing it.',
  },
  {
    q: 'Will we own our website, accounts and data?',
    a: 'Yes. Domains, hosting, ad accounts and data are set up in your company’s name, and everything we build is documented and handed over.',
  },
  {
    q: 'Do you offer support after launch?',
    a: 'Yes. You can choose ongoing IT support, marketing management or automation improvements on a monthly plan, or ask for help only when you need it.',
  },
] as const;

// Short "who we are" questions on the home page (with FAQPage markup), so
// search and AI answers see that DeepTek, DeepTek Innovations, DeepTek Digital
// and DeepTek Dev are one company, and that AI automation is a core service,
// plus the cost, timing and how-to-start questions visitors search for.
// Keep every answer to real services only: no client names or results.
export const homeFaqs = [
  {
    q: 'Does DeepTek do AI automation?',
    a: 'Yes. AI automation is one of DeepTek’s core services, alongside digital marketing. We build WhatsApp and website assistants, AI agents, lead follow-up, document processing and automatic reports for businesses in the UAE and across the GCC.',
  },
  {
    q: 'Does DeepTek do digital marketing?',
    a: 'Yes. We handle SEO, Google Business Profile, Google Ads, Meta Ads and social media management, and we connect marketing with automation so every enquiry gets a fast reply.',
  },
  {
    q: 'Are DeepTek Digital and DeepTek Dev part of DeepTek?',
    a: 'Yes. DeepTek Digital and DeepTek Dev are the social media brands of DeepTek Innovations FZC LLC, the company behind www.deeptek.ae. It is one company offering AI automation, digital marketing, creative media and IT solutions.',
  },
  {
    q: 'Where is DeepTek based?',
    a: 'DeepTek Innovations FZC LLC is based in Ajman, United Arab Emirates, at Amber Gem Tower on Sheikh Khalifa Street. We work with businesses in all seven emirates and, mostly remotely, in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.',
  },
  {
    q: 'How much does DeepTek cost?',
    a: 'It depends on what you need. After a free first consultation we send a written quote with a fixed or capped price, so you know the cost before any work starts. Monthly services such as marketing, automation care and IT support have no long lock-in.',
  },
  {
    q: 'How long does it take to see results?',
    a: 'A simple website, Google Business Profile setup or first automation is usually ready within a few weeks. SEO and organic social media build over several months, while paid ads can bring enquiries soon after launch. We share clear numbers every month.',
  },
  {
    q: 'How do I get started with DeepTek?',
    a: 'Book a free consultation through the contact form, WhatsApp or a phone call. We reply within one working day, learn about your business and goals, then send a clear plan with timelines and a price. Nothing starts until you agree.',
  },
] as const;
