// One page per core service, at /solutions/<slug>/ and /ar/solutions/<slug>/.
// Written "answer first" so search engines and AI answer engines (Google AI
// Overviews, ChatGPT, Perplexity) can quote a clear, self-contained answer.
//
// Rules for this copy (owner, 2026): no invented statistics, prices, clients,
// reviews or office address. Cities and countries appear once, in one honest
// "Where we work" section, never as separate thin pages.
// The Arabic copy needs a native speaker's review before launch.
import type { Lang } from '../i18n';
import { enPhase1, arPhase1 } from './service-pages-phase1';
import { enPhase1b, arPhase1b } from './service-pages-phase1b';
import { enPhase2a, arPhase2a } from './service-pages-phase2a';
import { enPhase2b, arPhase2b } from './service-pages-phase2b';

export type ServiceSlug =
  | 'ai-automation'
  | 'websites'
  | 'digital-marketing'
  | 'it-support'
  | 'social-media'
  | 'paid-ads'
  | 'seo'
  | 'creative-media'
  | 'branding'
  | 'graphic-design'
  | 'restaurant-ordering'
  | 'ai-agents'
  | 'whatsapp-automation'
  | 'ai-video'
  | 'photography'
  | 'video-production'
  | 'mobile-apps';

type Item = { title: string; body: string };
type Faq = { q: string; a: string };

export type ServicePage = {
  slug: ServiceSlug;
  /** Pillar on /solutions/ this page belongs to (anchor id). */
  pillar: 'ai' | 'marketing' | 'creative' | 'it';
  /** Section on /work/ with matching example projects. */
  workAnchor: string;
  /** Related blog article slugs (same file name in en and ar). */
  posts: string[];
  /** schema.org serviceType. */
  serviceType: string;
  nav: string;
  seoTitle: string;
  description: string;
  label: string;
  heading: string;
  /** Direct two to three sentence answer, shown under the heading. */
  answer: string;
  whatLabel: string;
  whatHeading: string;
  what: string[];
  included: Item[];
  forWho: Item[];
  steps: Item[];
  areas: string;
  faqs: Faq[];
};

const en: ServicePage[] = [
  {
    slug: 'ai-automation',
    pillar: 'ai',
    workAnchor: 'ai-it',
    posts: ['ai-automation-small-business-where-to-start', 'whatsapp-automation-restaurants-cafes-uae'],
    serviceType: 'AI automation',
    nav: 'AI automation',
    seoTitle: 'AI Automation in Dubai, UAE & GCC for Small Businesses | DeepTek',
    description:
      'AI automation for small businesses in Dubai, the UAE and the GCC: WhatsApp assistants, lead follow-up, document processing and reporting, with people kept in control.',
    label: 'AI automation',
    heading: 'AI automation for businesses in Dubai and the GCC.',
    answer:
      'DeepTek sets up AI automation for small and growing businesses in the UAE and across the GCC. We automate repetitive work such as answering common WhatsApp questions, following up on leads, reading invoices and building reports, using proven tools, and we design every automation so a person approves the important decisions.',
    whatLabel: 'In plain words',
    whatHeading: 'What AI automation means for a small business.',
    what: [
      'AI automation means letting software do the routine steps of a task that your team repeats every day. The software reads a message, a form or a document, decides what kind of request it is, and then replies, files it or passes it to the right person.',
      'For a restaurant that could be answering “are you open now?” on WhatsApp. For a clinic it could be sending booking links. For an office it could be pulling figures from invoices into a monthly report. The aim is the same: faster answers for customers and fewer hours of copying and pasting for your staff.',
      'AI is not right for everything. We start by finding the tasks where it clearly saves time, and we say so honestly when a simple form or a better process is the better answer.',
    ],
    included: [
      { title: 'Process review', body: 'We map where time goes each week and pick the first tasks worth automating.' },
      { title: 'WhatsApp and website assistants', body: 'Instant answers to common questions, bookings and enquiries, with an easy hand-over to a person.' },
      { title: 'Lead capture and follow-up', body: 'Enquiries from ads, forms and chats collected in one place, sorted and followed up on time.' },
      { title: 'Document and invoice processing', body: 'Details read from PDFs, receipts and forms and entered into your systems for review.' },
      { title: 'Automated reporting', body: 'Weekly or monthly figures gathered automatically into one clear dashboard.' },
      { title: 'Connections to your tools', body: 'Links between your CRM, accounting software, Google Workspace or Microsoft 365 and WhatsApp Business.' },
    ],
    forWho: [
      { title: 'Restaurants and cafes', body: 'WhatsApp replies for hours, menus and table bookings, and review requests after a visit.' },
      { title: 'Clinics and salons', body: 'Appointment links, reminders and answers to routine questions, with staff approving replies.' },
      { title: 'Retail and e-commerce', body: 'Order status updates, stock alerts and follow-ups on abandoned carts or quotes.' },
      { title: 'Offices and trading companies', body: 'Invoice data entry, approvals and month-end reporting without spreadsheets.' },
    ],
    steps: [
      { title: 'Free discovery call', body: 'We learn how your team works today and which tasks take the most time.' },
      { title: 'Written plan and price', body: 'You get a short plan for the first automation with a fixed or capped price.' },
      { title: 'Build and test', body: 'We build it with your real examples and test it with your team before it goes live.' },
      { title: 'Run and improve', body: 'We monitor it, fix what needs fixing and suggest the next task to automate.' },
    ],
    areas:
      'DeepTek is based in the United Arab Emirates and works with businesses in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. Because automation is set up and supported online, we also work with businesses in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman. Assistants can reply in English, Arabic or both.',
    faqs: [
      {
        q: 'What is the best first task to automate in a small business?',
        a: 'Usually the one your team repeats most often with the same answer, such as replying to common WhatsApp questions or following up on new enquiries. It is easy to measure and quick to set up, so you see the benefit early.',
      },
      {
        q: 'Can an AI assistant reply to customers in Arabic and English?',
        a: 'Yes. Assistants can detect the customer’s language and reply in Arabic or English. We test the replies with your team, and the assistant hands the chat to a person when it is not sure.',
      },
      {
        q: 'Is AI automation safe for customer data?',
        a: 'It can be, when it is set up carefully. We choose tools that meet your data requirements, keep sensitive data out of public models where needed, follow the data protection rules that apply to you, and design automations so a person approves important actions.',
      },
      {
        q: 'How much does AI automation cost?',
        a: 'It depends on the task and the tools involved. After a free discovery call we quote each automation at a fixed or capped price, so you know the cost before work starts.',
      },
      {
        q: 'Do we need new software for automation?',
        a: 'Often not. Where possible we connect the tools you already pay for, such as WhatsApp Business, Google Workspace, Microsoft 365 or your accounting software.',
      },
    ],
  },
  {
    slug: 'websites',
    pillar: 'it',
    workAnchor: 'websites',
    posts: ['business-website-cost-uae', 'local-seo-checklist-uae-small-business'],
    serviceType: 'Website design and development',
    nav: 'Websites',
    seoTitle: 'Website Design for Restaurants & Small Businesses in the UAE | DeepTek',
    description:
      'Fast, bilingual Arabic and English websites for restaurants, cafes, retail shops and small businesses in Dubai, the UAE and the GCC, built to bring in enquiries.',
    label: 'Websites',
    heading: 'Websites for restaurants and small businesses in the UAE.',
    answer:
      'DeepTek designs and builds fast, mobile-first websites for restaurants, cafes, retail shops and other small businesses in the UAE and the GCC. Sites can be in English, Arabic or both, are set up so customers can find you on Google, and make it easy to call, book or message you on WhatsApp. You own the domain, the site and the content.',
    whatLabel: 'In plain words',
    whatHeading: 'What a small business website should do.',
    what: [
      'Most customers look you up on their phone before they visit, call or order. A good small business website answers their questions in seconds: what you offer, where you are, when you are open and how to reach you.',
      'For a restaurant or cafe that means a menu that is easy to read on a phone, location and opening hours, and buttons to call, book or order. For a shop or service business it means clear services, photos and a quick way to send an enquiry.',
      'We build sites that load quickly, work properly in Arabic from right to left, and are ready for search engines from day one, so the site keeps bringing in customers after launch.',
    ],
    included: [
      { title: 'Design and copy', body: 'A clean design in your brand colours, with clear text written for your customers.' },
      { title: 'Arabic and English', body: 'Bilingual sites with proper right-to-left layouts, not a machine-translated copy.' },
      { title: 'Mobile-first speed', body: 'Pages that load quickly on phones, with optimised images and lean code.' },
      { title: 'Search-ready setup', body: 'Page titles, descriptions, structured data, sitemap and a connection to Google Search Console.' },
      { title: 'Enquiries and bookings', body: 'Click-to-call, WhatsApp, booking or order links and contact forms that reach you.' },
      { title: 'Hosting and handover', body: 'Secure hosting, your domain in your company name and simple instructions for updates.' },
    ],
    forWho: [
      { title: 'Restaurants, cafes and cloud kitchens', body: 'Menu pages, locations, opening hours, table bookings and links to delivery apps.' },
      { title: 'Retail shops', body: 'Product showcases or online stores, WhatsApp catalogues and store locations.' },
      { title: 'Salons, clinics and gyms', body: 'Service lists, prices if you want them shown, and online booking.' },
      { title: 'Trading and professional services', body: 'Clear company profiles, service pages and quote request forms.' },
    ],
    steps: [
      { title: 'Free discovery call', body: 'We agree what the site must do, which pages you need and which languages.' },
      { title: 'Plan and fixed price', body: 'You get a written scope, timeline and a fixed or capped price.' },
      { title: 'Design and build', body: 'You review the design and the working site in stages before launch.' },
      { title: 'Launch and support', body: 'We launch, connect Google tools and stay available for updates and improvements.' },
    ],
    areas:
      'DeepTek is based in the United Arab Emirates and builds websites for businesses in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. We work online with clients in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman too, in English and Arabic.',
    faqs: [
      {
        q: 'How much does a website cost for a small business in the UAE?',
        a: 'It depends on the number of pages, languages and features such as booking or online ordering. We quote a fixed or capped price after a free discovery call. Our article on website costs explains what affects the price.',
      },
      {
        q: 'How long does it take to build a restaurant or cafe website?',
        a: 'A simple site with a menu, location and booking or WhatsApp links usually takes a few weeks, depending on how quickly content and photos are ready. Larger sites are delivered in stages.',
      },
      {
        q: 'Can my website be in Arabic and English?',
        a: 'Yes. We build bilingual sites with a proper right-to-left Arabic layout, and each language has its own pages so both can appear in search results.',
      },
      {
        q: 'Will my website show up on Google?',
        a: 'Every site is built search-ready, with fast pages, clear titles, structured data and a sitemap, and we connect it to Google Search Console. Ranking also depends on your Google Business Profile, reviews and content over time, which we can help with.',
      },
      {
        q: 'Do I own my website and domain?',
        a: 'Yes. The domain, hosting and content are set up in your company’s name, and we hand over all access and instructions.',
      },
    ],
  },
  {
    slug: 'digital-marketing',
    pillar: 'marketing',
    workAnchor: 'marketing',
    posts: [
      'local-seo-checklist-uae-small-business',
      'qatar-digital-marketing-small-business',
      'saudi-small-business-digital-checklist',
    ],
    serviceType: 'Digital marketing',
    nav: 'Digital marketing',
    seoTitle: 'Digital Marketing, Local SEO & Google Ads in the UAE & GCC | DeepTek',
    description:
      'Local SEO, Google Business Profile, Google Ads, Meta Ads and social media content for small businesses in Dubai, the UAE and the GCC, reported in plain language.',
    label: 'Digital marketing',
    heading: 'Digital marketing and local SEO for the UAE and GCC.',
    answer:
      'DeepTek runs digital marketing for small businesses in the UAE and across the GCC: local SEO and Google Business Profile, Google Ads and Meta Ads, and social media content in English and Arabic. We set up tracking first, so every month you see which work brought in calls, messages and customers.',
    whatLabel: 'In plain words',
    whatHeading: 'What good digital marketing looks like for a small business.',
    what: [
      'For most small businesses, good marketing starts close to home: showing up when nearby customers search on Google or Google Maps, and staying visible on the social apps they already use.',
      'That means a complete Google Business Profile, a website that answers customers’ questions, regular posts that show what you do, and paid ads aimed at the right area and audience. Each part makes the others work better.',
      'We measure results in enquiries, calls, WhatsApp chats and bookings, not only likes and reach, and we explain the numbers in plain language every month.',
    ],
    included: [
      { title: 'Local SEO', body: 'Website and on-page improvements so you appear for searches in your area and city.' },
      { title: 'Google Business Profile', body: 'Correct details, photos, regular updates and replies to reviews.' },
      { title: 'Google Ads', body: 'Search and Maps campaigns for people already looking for what you sell.' },
      { title: 'Meta Ads', body: 'Instagram and Facebook campaigns, including ads that open a WhatsApp chat.' },
      { title: 'Social media content', body: 'A content calendar of posts, Reels and Stories in English and Arabic.' },
      { title: 'Tracking and reports', body: 'Conversion tracking and one simple monthly report you can actually read.' },
    ],
    forWho: [
      { title: 'Restaurants and cafes', body: 'Google Maps visibility, Instagram content and ads aimed at people nearby.' },
      { title: 'Retail and e-commerce', body: 'Seasonal campaigns for Ramadan, Eid and sale periods, tracked from ad to sale.' },
      { title: 'Clinics, salons and gyms', body: 'Local search, reviews and booking-focused ads.' },
      { title: 'Real estate and services', body: 'Lead generation from search and social into a CRM you own.' },
    ],
    steps: [
      { title: 'Free discovery call', body: 'We look at your current profile, website, ads and competitors.' },
      { title: 'Foundations first', body: 'We fix tracking, your Google Business Profile and the key pages before spending on ads.' },
      { title: 'Campaigns and content', body: 'We launch search, social and content work in line with an agreed monthly plan.' },
      { title: 'Monthly report', body: 'You see what changed, what it cost and what we recommend next.' },
    ],
    areas:
      'DeepTek is based in the United Arab Emirates and runs marketing for businesses in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. We also run campaigns for businesses in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman, targeting each campaign at the right country, city and language.',
    faqs: [
      {
        q: 'What is local SEO and why does it matter in the UAE?',
        a: 'Local SEO helps your business appear when people nearby search for what you offer, for example “cafe near me” or “IT support in Sharjah”. It combines a complete Google Business Profile, reviews and a website with clear location information.',
      },
      {
        q: 'Should a small business start with Google Ads or Instagram ads?',
        a: 'Google Ads reach people who are already searching, so they often suit urgent or high-intent needs. Instagram and Facebook ads suit visual products, offers and businesses people discover by browsing. Many businesses use both with a small, tested budget.',
      },
      {
        q: 'Can you run campaigns in Arabic and English?',
        a: 'Yes. We plan, write and target campaigns in both languages, and we can target different GCC countries and cities separately.',
      },
      {
        q: 'How do you report results?',
        a: 'Every month you get one plain-language report showing enquiries, calls, WhatsApp chats, spend and what we recommend next. Ad accounts stay in your name, so you can always see the data yourself.',
      },
      {
        q: 'How long does SEO take to work?',
        a: 'Fixes to your Google Business Profile and website can help within weeks, while ranking for competitive searches usually takes months of steady work. We never promise a specific position on Google, because no one can honestly guarantee it.',
      },
    ],
  },
  {
    slug: 'it-support',
    pillar: 'it',
    workAnchor: 'ai-it',
    posts: ['oman-small-business-it-checklist', 'saudi-small-business-digital-checklist'],
    serviceType: 'IT support and managed services',
    nav: 'IT support and cloud',
    seoTitle: 'IT Support, Cloud & Cybersecurity for Small Businesses in UAE | DeepTek',
    description:
      'IT setup and support for small businesses in the UAE and GCC: Microsoft 365, Google Workspace, cloud hosting, backups and cybersecurity, documented and in your name.',
    label: 'IT support and cloud',
    heading: 'IT support and cloud for small businesses in the UAE.',
    answer:
      'DeepTek sets up and supports the IT that small businesses in the UAE and GCC run on: business email with Microsoft 365 or Google Workspace, laptops and office networks, cloud hosting, backups and basic cybersecurity. Everything is set up in your company’s name, documented and supported on a monthly plan or when you need us.',
    whatLabel: 'In plain words',
    whatHeading: 'What IT support covers for a small business.',
    what: [
      'Small businesses rarely have an IT person, so accounts end up in personal names, passwords are shared and nobody is sure whether the backups work.',
      'IT support fixes that in a planned way: company email and file sharing, managed laptops and phones, secure sign-in, a reliable office network and backups that are tested.',
      'After the setup we look after it, help your staff when something breaks and keep a written record of every system, so you are never locked in to one person or company.',
    ],
    included: [
      { title: 'Business email and files', body: 'Microsoft 365 or Google Workspace set up, migrated and managed.' },
      { title: 'Office and remote setup', body: 'Laptops, printers, Wi-Fi and networks for new offices, shops and remote teams.' },
      { title: 'Cloud hosting and migration', body: 'Websites, apps and files moved to reliable cloud hosting.' },
      { title: 'Security baseline', body: 'Multi-factor sign-in, device protection, access control and staff guidance.' },
      { title: 'Backup and recovery', body: 'Automatic backups that we test, so data can actually be restored.' },
      { title: 'Managed support', body: 'Help for your team when something breaks, on a monthly plan or as needed.' },
    ],
    forWho: [
      { title: 'New offices and shops', body: 'Everything set up correctly from the first day, in the company’s name.' },
      { title: 'Trading and logistics companies', body: 'Managed devices, shared files and secure access for office and field staff.' },
      { title: 'Clinics and professional services', body: 'Secure email, file sharing and backups for sensitive client data.' },
      { title: 'Restaurants and retail', body: 'Reliable Wi-Fi, POS connections, cameras on the network and devices that just work.' },
    ],
    steps: [
      { title: 'Free discovery call', body: 'We list your accounts, devices and risks in a short written summary.' },
      { title: 'Plan and price', body: 'You get a setup plan with a fixed or capped price and an optional monthly plan.' },
      { title: 'Setup and migration', body: 'We set up, move data and secure accounts with as little downtime as possible.' },
      { title: 'Support and review', body: 'We support your team and review security and backups regularly.' },
    ],
    areas:
      'DeepTek is based in the United Arab Emirates and supports businesses in Dubai, Abu Dhabi, Sharjah, Ajman, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. Cloud, email and security work can be done remotely for businesses in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.',
    faqs: [
      {
        q: 'Should my business use Microsoft 365 or Google Workspace?',
        a: 'Both work well for small businesses. Microsoft 365 suits teams that rely on Word, Excel and Outlook; Google Workspace suits teams that work mostly in the browser. We recommend one based on how your team works and set it up properly.',
      },
      {
        q: 'Do you offer IT support on a monthly plan?',
        a: 'Yes. You can choose a monthly support plan or ask for help only when you need it. Monthly plans have no long lock-in.',
      },
      {
        q: 'Can you support businesses outside the UAE?',
        a: 'Yes. Email, cloud, security and most support can be handled remotely for businesses in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.',
      },
      {
        q: 'What are the most important security steps for a small business?',
        a: 'Turn on multi-factor sign-in for every account, keep company accounts in the company’s name, keep devices updated, and run backups that are tested. These few steps prevent most common problems.',
      },
    ],
  },
];

const ar: ServicePage[] = [
  {
    ...en[0],
    nav: 'الأتمتة بالذكاء الاصطناعي',
    seoTitle: 'الأتمتة بالذكاء الاصطناعي في دبي والإمارات والخليج للشركات الصغيرة | DeepTek',
    description:
      'أتمتة بالذكاء الاصطناعي للشركات الصغيرة في دبي والإمارات والخليج: مساعدات واتساب ومتابعة العملاء ومعالجة المستندات والتقارير، مع بقاء القرار بيد فريقك.',
    label: 'الأتمتة بالذكاء الاصطناعي',
    heading: 'الأتمتة بالذكاء الاصطناعي للشركات في دبي والخليج.',
    answer:
      'تقدم DeepTek حلول الأتمتة بالذكاء الاصطناعي للشركات الصغيرة والنامية في الإمارات ودول الخليج. نؤتمت الأعمال المتكررة مثل الرد على أسئلة واتساب الشائعة ومتابعة العملاء المحتملين وقراءة الفواتير وإعداد التقارير، باستخدام أدوات مجربة، ونصمم كل أتمتة بحيث يوافق شخص من فريقك على القرارات المهمة.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'ماذا تعني الأتمتة بالذكاء الاصطناعي لشركة صغيرة.',
    what: [
      'الأتمتة بالذكاء الاصطناعي تعني أن يتولى البرنامج الخطوات الروتينية في مهمة يكررها فريقك كل يوم. يقرأ البرنامج الرسالة أو النموذج أو المستند، ويحدد نوع الطلب، ثم يرد عليه أو يحفظه أو يحوله إلى الشخص المناسب.',
      'في المطعم قد يكون ذلك الرد على سؤال "هل أنتم مفتوحون الآن؟" عبر واتساب. وفي العيادة إرسال روابط الحجز. وفي المكتب نقل الأرقام من الفواتير إلى تقرير شهري. والهدف واحد: ردود أسرع للعملاء وساعات أقل من النسخ واللصق لفريقك.',
      'الذكاء الاصطناعي ليس مناسباً لكل شيء. نبدأ بتحديد المهام التي يوفر فيها الوقت بوضوح، ونقول لك بصراحة عندما يكون نموذج بسيط أو تحسين في طريقة العمل هو الحل الأفضل.',
    ],
    included: [
      { title: 'مراجعة سير العمل', body: 'نحدد أين يذهب وقت فريقك كل أسبوع ونختار أول المهام التي تستحق الأتمتة.' },
      { title: 'مساعدات واتساب والموقع', body: 'ردود فورية على الأسئلة الشائعة والحجوزات والاستفسارات، مع تحويل سهل إلى موظف.' },
      { title: 'جمع العملاء المحتملين ومتابعتهم', body: 'استفسارات الإعلانات والنماذج والمحادثات في مكان واحد، مرتبة ومتابعة في الوقت المناسب.' },
      { title: 'معالجة المستندات والفواتير', body: 'قراءة البيانات من ملفات PDF والإيصالات والنماذج وإدخالها في أنظمتك للمراجعة.' },
      { title: 'تقارير تلقائية', body: 'أرقام أسبوعية أو شهرية تُجمع تلقائياً في لوحة واحدة واضحة.' },
      { title: 'الربط مع أدواتك', body: 'ربط نظام إدارة العملاء وبرنامج المحاسبة و Google Workspace أو Microsoft 365 مع واتساب للأعمال.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي', body: 'ردود واتساب على المواعيد والقائمة وحجز الطاولات، وطلب التقييم بعد الزيارة.' },
      { title: 'العيادات والصالونات', body: 'روابط الحجز والتذكير والرد على الأسئلة الروتينية، مع موافقة الموظفين على الردود.' },
      { title: 'التجزئة والتجارة الإلكترونية', body: 'تحديثات حالة الطلب وتنبيهات المخزون ومتابعة السلال المتروكة وعروض الأسعار.' },
      { title: 'المكاتب والشركات التجارية', body: 'إدخال بيانات الفواتير والموافقات وتقارير نهاية الشهر دون جداول بيانات.' },
    ],
    steps: [
      { title: 'مكالمة تعارف مجانية', body: 'نتعرف على طريقة عمل فريقك اليوم والمهام التي تأخذ أكثر وقت.' },
      { title: 'خطة مكتوبة وسعر واضح', body: 'تحصل على خطة قصيرة لأول أتمتة بسعر ثابت أو بسقف محدد.' },
      { title: 'البناء والاختبار', body: 'نبنيها بأمثلة حقيقية من عملك ونختبرها مع فريقك قبل التشغيل.' },
      { title: 'التشغيل والتحسين', body: 'نراقبها ونصلح ما يلزم ونقترح المهمة التالية للأتمتة.' },
    ],
    areas:
      'مقر DeepTek في دولة الإمارات العربية المتحدة، ونعمل مع الشركات في دبي وأبوظبي والشارقة وعجمان ورأس الخيمة والفجيرة وأم القيوين والعين. ولأن الأتمتة تُجهَّز وتُدعم عبر الإنترنت، نعمل أيضاً مع الشركات في السعودية وقطر والكويت والبحرين وعُمان. ويمكن للمساعدات أن ترد بالعربية أو الإنجليزية أو بكلتيهما.',
    faqs: [
      {
        q: 'ما أفضل مهمة نبدأ بأتمتتها في شركة صغيرة؟',
        a: 'عادة المهمة التي يكررها فريقك كثيراً وبالإجابة نفسها، مثل الرد على أسئلة واتساب الشائعة أو متابعة الاستفسارات الجديدة. فهي سهلة القياس وسريعة التجهيز، فترى فائدتها مبكراً.',
      },
      {
        q: 'هل يستطيع المساعد الذكي الرد على العملاء بالعربية والإنجليزية؟',
        a: 'نعم. يتعرف المساعد على لغة العميل ويرد بالعربية أو الإنجليزية. نختبر الردود مع فريقك، ويحوّل المساعد المحادثة إلى موظف عندما لا يكون متأكداً.',
      },
      {
        q: 'هل الأتمتة بالذكاء الاصطناعي آمنة لبيانات العملاء؟',
        a: 'نعم عند تجهيزها بعناية. نختار أدوات تناسب متطلبات بياناتك، ونبعد البيانات الحساسة عن النماذج العامة عند الحاجة، ونلتزم بقواعد حماية البيانات التي تنطبق عليك، ونصمم الأتمتة بحيث يوافق شخص على الإجراءات المهمة.',
      },
      {
        q: 'كم تكلف الأتمتة بالذكاء الاصطناعي؟',
        a: 'يعتمد ذلك على المهمة والأدوات المستخدمة. بعد مكالمة تعارف مجانية نقدم سعراً ثابتاً أو بسقف محدد لكل أتمتة، فتعرف التكلفة قبل بدء العمل.',
      },
      {
        q: 'هل نحتاج إلى برامج جديدة للأتمتة؟',
        a: 'غالباً لا. نربط قدر الإمكان الأدوات التي تدفع ثمنها أصلاً، مثل واتساب للأعمال و Google Workspace و Microsoft 365 أو برنامج المحاسبة.',
      },
    ],
  },
  {
    ...en[1],
    nav: 'المواقع الإلكترونية',
    seoTitle: 'تصميم مواقع للمطاعم والشركات الصغيرة في الإمارات | DeepTek',
    description:
      'مواقع سريعة بالعربية والإنجليزية للمطاعم والمقاهي والمتاجر والشركات الصغيرة في دبي والإمارات والخليج، مصممة لجلب الاستفسارات والحجوزات.',
    label: 'المواقع الإلكترونية',
    heading: 'مواقع للمطاعم والشركات الصغيرة في الإمارات.',
    answer:
      'تصمم DeepTek وتبني مواقع سريعة ومناسبة للجوال للمطاعم والمقاهي والمتاجر وغيرها من الشركات الصغيرة في الإمارات والخليج. يمكن أن يكون الموقع بالعربية أو الإنجليزية أو بكلتيهما، ومُجهزاً ليجدك العملاء على Google، ويسهّل عليهم الاتصال أو الحجز أو مراسلتك عبر واتساب. النطاق والموقع والمحتوى ملك لك.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'ما الذي يجب أن يقدمه موقع الشركة الصغيرة.',
    what: [
      'معظم العملاء يبحثون عنك على هواتفهم قبل الزيارة أو الاتصال أو الطلب. والموقع الجيد يجيب عن أسئلتهم في ثوانٍ: ماذا تقدم، وأين أنت، ومتى تفتح، وكيف يتواصلون معك.',
      'للمطعم أو المقهى يعني ذلك قائمة طعام سهلة القراءة على الهاتف، والموقع ومواعيد العمل، وأزراراً للاتصال أو الحجز أو الطلب. وللمتجر أو شركة الخدمات يعني خدمات واضحة وصوراً وطريقة سريعة لإرسال استفسار.',
      'نبني مواقع سريعة التحميل، تعمل بشكل صحيح بالعربية من اليمين إلى اليسار، وجاهزة لمحركات البحث من اليوم الأول، ليستمر الموقع في جلب العملاء بعد الإطلاق.',
    ],
    included: [
      { title: 'التصميم والنصوص', body: 'تصميم أنيق بألوان علامتك، مع نصوص واضحة مكتوبة لعملائك.' },
      { title: 'العربية والإنجليزية', body: 'مواقع بلغتين بتخطيط صحيح من اليمين إلى اليسار، وليست ترجمة آلية.' },
      { title: 'سرعة على الجوال', body: 'صفحات سريعة التحميل على الهواتف، بصور محسّنة وكود خفيف.' },
      { title: 'جاهزية لمحركات البحث', body: 'عناوين الصفحات والأوصاف والبيانات المنظمة وخريطة الموقع والربط مع Google Search Console.' },
      { title: 'الاستفسارات والحجوزات', body: 'أزرار الاتصال وواتساب وروابط الحجز أو الطلب ونماذج تواصل تصل إليك.' },
      { title: 'الاستضافة والتسليم', body: 'استضافة آمنة ونطاق باسم شركتك وتعليمات بسيطة للتحديث.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي والمطابخ السحابية', body: 'صفحات القائمة والفروع ومواعيد العمل وحجز الطاولات وروابط تطبيقات التوصيل.' },
      { title: 'متاجر التجزئة', body: 'عرض المنتجات أو متاجر إلكترونية وكتالوجات واتساب ومواقع الفروع.' },
      { title: 'الصالونات والعيادات والنوادي الرياضية', body: 'قوائم الخدمات والأسعار إن رغبت بعرضها والحجز عبر الإنترنت.' },
      { title: 'الشركات التجارية والخدمات المهنية', body: 'ملفات تعريف واضحة للشركة وصفحات الخدمات ونماذج طلب عرض السعر.' },
    ],
    steps: [
      { title: 'مكالمة تعارف مجانية', body: 'نتفق على ما يجب أن يحققه الموقع والصفحات واللغات المطلوبة.' },
      { title: 'خطة وسعر ثابت', body: 'تحصل على نطاق عمل مكتوب وجدول زمني وسعر ثابت أو بسقف محدد.' },
      { title: 'التصميم والبناء', body: 'تراجع التصميم والموقع العامل على مراحل قبل الإطلاق.' },
      { title: 'الإطلاق والدعم', body: 'نطلق الموقع ونربط أدوات Google ونبقى متاحين للتحديثات والتحسينات.' },
    ],
    areas:
      'مقر DeepTek في دولة الإمارات العربية المتحدة، ونبني مواقع للشركات في دبي وأبوظبي والشارقة وعجمان ورأس الخيمة والفجيرة وأم القيوين والعين. ونعمل عبر الإنترنت مع عملاء في السعودية وقطر والكويت والبحرين وعُمان أيضاً، بالعربية والإنجليزية.',
    faqs: [
      {
        q: 'كم تكلفة موقع لشركة صغيرة في الإمارات؟',
        a: 'يعتمد ذلك على عدد الصفحات واللغات والميزات مثل الحجز أو الطلب عبر الإنترنت. نقدم سعراً ثابتاً أو بسقف محدد بعد مكالمة تعارف مجانية، ومقالنا عن تكلفة المواقع يشرح ما يؤثر في السعر.',
      },
      {
        q: 'كم يستغرق بناء موقع لمطعم أو مقهى؟',
        a: 'الموقع البسيط مع القائمة والموقع وروابط الحجز أو واتساب يستغرق عادة بضعة أسابيع، حسب سرعة تجهيز المحتوى والصور. أما المواقع الأكبر فتُسلَّم على مراحل.',
      },
      {
        q: 'هل يمكن أن يكون موقعي بالعربية والإنجليزية؟',
        a: 'نعم. نبني مواقع بلغتين بتخطيط عربي صحيح من اليمين إلى اليسار، ولكل لغة صفحاتها الخاصة لتظهر كلتاهما في نتائج البحث.',
      },
      {
        q: 'هل سيظهر موقعي على Google؟',
        a: 'نبني كل موقع جاهزاً لمحركات البحث، بصفحات سريعة وعناوين واضحة وبيانات منظمة وخريطة موقع، ونربطه مع Google Search Console. ويعتمد الترتيب أيضاً على ملفك في Google Business Profile والتقييمات والمحتوى مع الوقت، ويمكننا المساعدة في ذلك.',
      },
      {
        q: 'هل أملك موقعي ونطاقي؟',
        a: 'نعم. يُسجَّل النطاق والاستضافة والمحتوى باسم شركتك، ونسلمك جميع بيانات الدخول والتعليمات.',
      },
    ],
  },
  {
    ...en[2],
    nav: 'التسويق الرقمي',
    seoTitle: 'التسويق الرقمي وتحسين البحث المحلي وإعلانات Google في الإمارات والخليج | DeepTek',
    description:
      'تحسين البحث المحلي و Google Business Profile وإعلانات Google و Meta ومحتوى التواصل الاجتماعي للشركات الصغيرة في دبي والإمارات والخليج، بتقارير واضحة.',
    label: 'التسويق الرقمي',
    heading: 'التسويق الرقمي وتحسين البحث المحلي في الإمارات والخليج.',
    answer:
      'تدير DeepTek التسويق الرقمي للشركات الصغيرة في الإمارات ودول الخليج: تحسين البحث المحلي و Google Business Profile، وإعلانات Google و Meta، ومحتوى التواصل الاجتماعي بالعربية والإنجليزية. نجهز التتبع أولاً، لترى كل شهر أي عمل جلب لك المكالمات والرسائل والعملاء.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'كيف يبدو التسويق الرقمي الجيد لشركة صغيرة.',
    what: [
      'لمعظم الشركات الصغيرة يبدأ التسويق الجيد من المنطقة القريبة: أن تظهر عندما يبحث العملاء القريبون على Google أو خرائط Google، وأن تبقى حاضراً على تطبيقات التواصل التي يستخدمونها.',
      'وهذا يعني ملفاً مكتملاً على Google Business Profile، وموقعاً يجيب عن أسئلة العملاء، ومنشورات منتظمة تعرض ما تقدمه، وإعلانات مدفوعة موجهة إلى المنطقة والجمهور المناسبين. وكل جزء يقوي الأجزاء الأخرى.',
      'نقيس النتائج بالاستفسارات والمكالمات ومحادثات واتساب والحجوزات، وليس بالإعجابات والوصول فقط، ونشرح الأرقام بلغة واضحة كل شهر.',
    ],
    included: [
      { title: 'تحسين البحث المحلي', body: 'تحسينات للموقع والصفحات لتظهر في عمليات البحث في منطقتك ومدينتك.' },
      { title: 'Google Business Profile', body: 'بيانات صحيحة وصور وتحديثات منتظمة وردود على التقييمات.' },
      { title: 'إعلانات Google', body: 'حملات البحث والخرائط للأشخاص الذين يبحثون فعلاً عما تبيعه.' },
      { title: 'إعلانات Meta', body: 'حملات إنستغرام وفيسبوك، ومنها إعلانات تفتح محادثة واتساب.' },
      { title: 'محتوى التواصل الاجتماعي', body: 'جدول محتوى من المنشورات والريلز والقصص بالعربية والإنجليزية.' },
      { title: 'التتبع والتقارير', body: 'تتبع التحويلات وتقرير شهري واحد بسيط وسهل القراءة.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي', body: 'الظهور على خرائط Google ومحتوى إنستغرام وإعلانات للأشخاص القريبين.' },
      { title: 'التجزئة والتجارة الإلكترونية', body: 'حملات موسمية لرمضان والعيد وفترات التخفيضات، متتبعة من الإعلان إلى البيع.' },
      { title: 'العيادات والصالونات والنوادي الرياضية', body: 'البحث المحلي والتقييمات وإعلانات تركز على الحجز.' },
      { title: 'العقارات والخدمات', body: 'جذب العملاء المحتملين من البحث والتواصل الاجتماعي إلى نظام إدارة عملاء تملكه.' },
    ],
    steps: [
      { title: 'مكالمة تعارف مجانية', body: 'نراجع ملفك الحالي وموقعك وإعلاناتك ومنافسيك.' },
      { title: 'الأساسيات أولاً', body: 'نصلح التتبع وملف Google Business Profile والصفحات الأساسية قبل الإنفاق على الإعلانات.' },
      { title: 'الحملات والمحتوى', body: 'نطلق أعمال البحث والتواصل الاجتماعي والمحتوى وفق خطة شهرية متفق عليها.' },
      { title: 'تقرير شهري', body: 'ترى ما الذي تغير وكم كلّف وما نوصي به بعد ذلك.' },
    ],
    areas:
      'مقر DeepTek في دولة الإمارات العربية المتحدة، وندير التسويق للشركات في دبي وأبوظبي والشارقة وعجمان ورأس الخيمة والفجيرة وأم القيوين والعين. وندير أيضاً حملات للشركات في السعودية وقطر والكويت والبحرين وعُمان، مع توجيه كل حملة إلى الدولة والمدينة واللغة المناسبة.',
    faqs: [
      {
        q: 'ما هو تحسين البحث المحلي ولماذا يهم في الإمارات؟',
        a: 'يساعد تحسين البحث المحلي شركتك على الظهور عندما يبحث القريبون منك عما تقدمه، مثل "مقهى قريب مني" أو "دعم تقني في الشارقة". ويجمع بين ملف مكتمل على Google Business Profile والتقييمات وموقع يوضح معلومات الموقع الجغرافي.',
      },
      {
        q: 'هل تبدأ الشركة الصغيرة بإعلانات Google أم إعلانات إنستغرام؟',
        a: 'إعلانات Google تصل إلى من يبحثون فعلاً، فهي تناسب الاحتياجات العاجلة أو عالية النية. وإعلانات إنستغرام وفيسبوك تناسب المنتجات المرئية والعروض والأعمال التي يكتشفها الناس أثناء التصفح. وكثير من الشركات تستخدم الاثنين بميزانية صغيرة مجربة.',
      },
      {
        q: 'هل تديرون حملات بالعربية والإنجليزية؟',
        a: 'نعم. نخطط الحملات ونكتبها ونوجهها باللغتين، ويمكننا استهداف كل دولة ومدينة خليجية على حدة.',
      },
      {
        q: 'كيف تعرضون النتائج؟',
        a: 'تحصل كل شهر على تقرير واحد بلغة واضحة يعرض الاستفسارات والمكالمات ومحادثات واتساب والإنفاق وتوصياتنا التالية. وتبقى الحسابات الإعلانية باسمك لترى البيانات بنفسك دائماً.',
      },
      {
        q: 'كم يستغرق تحسين محركات البحث ليظهر أثره؟',
        a: 'قد تساعد تحسينات ملف Google Business Profile والموقع خلال أسابيع، بينما يستغرق الترتيب في عمليات البحث التنافسية عادة أشهراً من العمل المنتظم. ولا نعد بمركز محدد على Google، لأن أحداً لا يستطيع ضمان ذلك بصدق.',
      },
    ],
  },
  {
    ...en[3],
    nav: 'الدعم التقني والسحابة',
    seoTitle: 'الدعم التقني والسحابة والأمن السيبراني للشركات الصغيرة في الإمارات | DeepTek',
    description:
      'تجهيز ودعم تقنية المعلومات للشركات الصغيرة في الإمارات والخليج: Microsoft 365 و Google Workspace والاستضافة السحابية والنسخ الاحتياطي والأمن السيبراني، موثقة وباسمك.',
    label: 'الدعم التقني والسحابة',
    heading: 'الدعم التقني والسحابة للشركات الصغيرة في الإمارات.',
    answer:
      'تجهز DeepTek وتدعم تقنية المعلومات التي تعمل بها الشركات الصغيرة في الإمارات والخليج: البريد الإلكتروني للأعمال عبر Microsoft 365 أو Google Workspace، والأجهزة وشبكات المكاتب، والاستضافة السحابية، والنسخ الاحتياطي، وأساسيات الأمن السيبراني. كل شيء يُجهَّز باسم شركتك ويُوثَّق ويُدعم بخطة شهرية أو عند الحاجة.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'ماذا يشمل الدعم التقني لشركة صغيرة.',
    what: [
      'نادراً ما يكون لدى الشركات الصغيرة موظف تقني، فتنتهي الحسابات بأسماء شخصية، وتُشارك كلمات المرور، ولا يعرف أحد إن كانت النسخ الاحتياطية تعمل.',
      'الدعم التقني يعالج ذلك بخطة واضحة: بريد إلكتروني ومشاركة ملفات باسم الشركة، وأجهزة وهواتف مُدارة، وتسجيل دخول آمن، وشبكة مكتب موثوقة، ونسخ احتياطية مُختبرة.',
      'بعد التجهيز نتولى المتابعة، ونساعد موظفيك عند حدوث مشكلة، ونحتفظ بسجل مكتوب لكل نظام، فلا تبقى مرتبطاً بشخص أو شركة واحدة.',
    ],
    included: [
      { title: 'البريد والملفات', body: 'تجهيز Microsoft 365 أو Google Workspace ونقل البيانات وإدارتها.' },
      { title: 'تجهيز المكاتب والعمل عن بُعد', body: 'أجهزة وطابعات وواي فاي وشبكات للمكاتب والمتاجر الجديدة والفرق عن بُعد.' },
      { title: 'الاستضافة والانتقال إلى السحابة', body: 'نقل المواقع والتطبيقات والملفات إلى استضافة سحابية موثوقة.' },
      { title: 'أساسيات الأمان', body: 'تسجيل دخول متعدد العوامل وحماية الأجهزة وإدارة الصلاحيات وإرشاد الموظفين.' },
      { title: 'النسخ الاحتياطي والاستعادة', body: 'نسخ احتياطية تلقائية نختبرها، لتتمكن فعلاً من استعادة البيانات.' },
      { title: 'دعم مُدار', body: 'مساعدة فريقك عند حدوث أي عطل، بخطة شهرية أو حسب الحاجة.' },
    ],
    forWho: [
      { title: 'المكاتب والمتاجر الجديدة', body: 'كل شيء مُجهز بشكل صحيح من اليوم الأول وباسم الشركة.' },
      { title: 'الشركات التجارية واللوجستية', body: 'أجهزة مُدارة وملفات مشتركة ووصول آمن لموظفي المكتب والميدان.' },
      { title: 'العيادات والخدمات المهنية', body: 'بريد آمن ومشاركة ملفات ونسخ احتياطية لبيانات العملاء الحساسة.' },
      { title: 'المطاعم والتجزئة', body: 'واي فاي موثوق وربط أنظمة نقاط البيع والكاميرات وأجهزة تعمل دون مشاكل.' },
    ],
    steps: [
      { title: 'مكالمة تعارف مجانية', body: 'ندوّن حساباتك وأجهزتك والمخاطر في ملخص مكتوب قصير.' },
      { title: 'خطة وسعر', body: 'تحصل على خطة تجهيز بسعر ثابت أو بسقف محدد وخطة شهرية اختيارية.' },
      { title: 'التجهيز والنقل', body: 'نجهز الأنظمة وننقل البيانات ونؤمن الحسابات بأقل توقف ممكن.' },
      { title: 'الدعم والمراجعة', body: 'ندعم فريقك ونراجع الأمان والنسخ الاحتياطية بانتظام.' },
    ],
    areas:
      'مقر DeepTek في دولة الإمارات العربية المتحدة، وندعم الشركات في دبي وأبوظبي والشارقة وعجمان ورأس الخيمة والفجيرة وأم القيوين والعين. ويمكن تنفيذ أعمال السحابة والبريد والأمان عن بُعد للشركات في السعودية وقطر والكويت والبحرين وعُمان.',
    faqs: [
      {
        q: 'هل تستخدم شركتي Microsoft 365 أم Google Workspace؟',
        a: 'كلاهما مناسب للشركات الصغيرة. يناسب Microsoft 365 الفرق التي تعتمد على Word و Excel و Outlook، ويناسب Google Workspace الفرق التي تعمل غالباً من المتصفح. نوصي بأحدهما حسب طريقة عمل فريقك ونجهزه بشكل صحيح.',
      },
      {
        q: 'هل تقدمون الدعم التقني بخطة شهرية؟',
        a: 'نعم. يمكنك اختيار خطة دعم شهرية أو طلب المساعدة عند الحاجة فقط. والخطط الشهرية بلا التزام طويل.',
      },
      {
        q: 'هل تدعمون شركات خارج الإمارات؟',
        a: 'نعم. يمكن إدارة البريد والسحابة والأمان ومعظم الدعم عن بُعد للشركات في السعودية وقطر والكويت والبحرين وعُمان.',
      },
      {
        q: 'ما أهم خطوات الأمان لشركة صغيرة؟',
        a: 'فعّل تسجيل الدخول متعدد العوامل لكل حساب، وأبقِ حسابات الشركة باسم الشركة، وحدّث الأجهزة باستمرار، وشغّل نسخاً احتياطية مُختبرة. هذه الخطوات القليلة تمنع معظم المشاكل الشائعة.',
      },
    ],
  },
];

// Display order (owner, 2026-12-05): AI automation, Digital marketing,
// Creative media, then End-to-end IT solutions.
const order: ServiceSlug[] = [
  'ai-automation',
  'ai-agents',
  'whatsapp-automation',
  'digital-marketing',
  'social-media',
  'paid-ads',
  'seo',
  'creative-media',
  'branding',
  'graphic-design',
  'ai-video',
  'photography',
  'video-production',
  'websites',
  'mobile-apps',
  'restaurant-ordering',
  'it-support',
];
const sorted = (pages: ServicePage[]) => [...pages].sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug));
const enAll = sorted([...en, ...enPhase1, ...enPhase1b, ...enPhase2a, ...enPhase2b]);
const arAll = sorted([...ar, ...arPhase1, ...arPhase1b, ...arPhase2a, ...arPhase2b]);

export const servicePages = (lang: Lang): ServicePage[] => (lang === 'ar' ? arAll : enAll);
export const servicePage = (lang: Lang, slug: string) => servicePages(lang).find((p) => p.slug === slug);
export const serviceSlugs = enAll.map((p) => p.slug);
