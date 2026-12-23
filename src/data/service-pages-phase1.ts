// Phase 1 service pages (December 2026): Creative media hub, Social media,
// Paid ads and SEO. Same shape and rules as service-pages.ts: answer first,
// no invented numbers, prices, clients or reviews, one honest "Where we work".
// DeepTek delivers through one accountable team managed by DeepTek (partner
// specialists per section); never state staff numbers.
// The Arabic copy needs a native speaker's review before launch.
import type { ServicePage } from './service-pages';

export const enPhase1: ServicePage[] = [
  {
    slug: 'social-media',
    pillar: 'marketing',
    workAnchor: 'marketing',
    posts: ['qatar-digital-marketing-small-business'],
    serviceType: 'Social media management',
    nav: 'Social media management',
    seoTitle: 'Social Media Management in Dubai, Ajman & the UAE | DeepTek',
    description:
      'Social media management for small businesses in the UAE and GCC: content plans, posts, Reels and Stories in English and Arabic, set-up and monthly reports.',
    label: 'Social media management',
    heading: 'Social media management for businesses in the UAE.',
    answer:
      'DeepTek manages Instagram, Facebook, TikTok and LinkedIn accounts for small businesses in the UAE and the GCC. We plan a monthly content calendar, design and write the posts, Reels and Stories in English and Arabic, publish them on schedule and report each month on what brought messages, calls and visits.',
    whatLabel: 'In plain words',
    whatHeading: 'What social media management covers.',
    what: [
      'Social media management means someone owns your accounts week after week: deciding what to post, creating it, publishing it on time and replying to what comes back. For most small businesses the hard part is keeping that rhythm going while also running the business.',
      'We start from your customers: what they ask, what they look at before they buy and which platform they use. A cafe usually needs Instagram and TikTok, a trading company LinkedIn, a clinic Instagram and Google. We then build a simple monthly plan that mixes useful posts, behind-the-scenes content and offers.',
      'Every month you see what was posted and what it led to: the messages, calls, bookings and visits, as well as likes and reach. Paid promotion is optional and planned separately on our paid ads page.',
    ],
    included: [
      { title: 'Account set-up and clean-up', body: 'Profiles completed with the right name, bio, contact buttons, highlights and links, on the platforms that suit you.' },
      { title: 'Monthly content calendar', body: 'A plan of posts, Reels and Stories agreed with you before the month starts.' },
      { title: 'Design and copywriting', body: 'Visuals in your brand style, with captions written separately in English and Arabic.' },
      { title: 'Reels and short video', body: 'Short videos edited for Reels, TikTok and Shorts from your footage or ours.' },
      { title: 'Publishing and community', body: 'Posts published on schedule, with comments and messages answered or passed to your team.' },
      { title: 'Monthly report', body: 'One clear report on reach, messages, calls and bookings, with what we will change next month.' },
    ],
    forWho: [
      { title: 'Restaurants and cafes', body: 'Menu highlights, new dishes, offers and Reels that make people want to visit this week.' },
      { title: 'Salons, spas and clinics', body: 'Before-you-book information, team introductions and booking links, within the advertising rules for your sector.' },
      { title: 'Retail, fashion and perfume', body: 'Product posts, seasonal campaigns for Ramadan, Eid and sale periods, and WhatsApp order buttons.' },
      { title: 'Trading and professional services', body: 'LinkedIn content that explains what you do and builds trust with business buyers.' },
    ],
    steps: [
      { title: 'Free review', body: 'We look at your current accounts, competitors and customers and tell you what to fix first.' },
      { title: 'Plan and monthly price', body: 'You get a written plan with the platforms, number of posts per month and a fixed monthly price.' },
      { title: 'Create and publish', body: 'We create the month’s content, you approve it, and we publish on schedule.' },
      { title: 'Report and improve', body: 'Each month we report results and adjust the plan.' },
    ],
    areas: 'We manage accounts from our office in Ajman. Content is planned and approved online, and when a post needs new photos or video we arrange a shoot at your location in the UAE. Accounts for businesses in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman are run fully online, with captions written for customers in each country.',
    faqs: [
      {
        q: 'Which social media platforms should a small business in the UAE use?',
        a: 'The ones your customers use. For restaurants, cafes, salons and shops that is usually Instagram, with TikTok and Facebook as extras. For business-to-business companies LinkedIn matters most. We recommend two or three platforms done well rather than every platform done poorly.',
      },
      {
        q: 'Do you create content in Arabic and English?',
        a: 'Yes. Captions and on-screen text are written in both languages, and Arabic is written for Gulf audiences rather than translated word for word.',
      },
      {
        q: 'Do I need an advertiser permit to post promotions on my business account?',
        a: 'The UAE Media Council requires an advertiser permit for people who promote products on social media. Businesses promoting their own products on their own accounts are exempt under the published rules, but influencers you pay or gift products to need a permit. We check this before any collaboration.',
      },
      {
        q: 'How much does social media management cost?',
        a: 'It depends on the platforms and how many posts and videos you need each month. You get a fixed monthly price after a free review, with no long lock-in.',
      },
      {
        q: 'Will social media bring customers straight away?',
        a: 'Organic social media builds trust and awareness over weeks and months. If you need enquiries quickly, we combine it with a small paid campaign and track the results from the first week.',
      },
    ],
  },
  {
    slug: 'paid-ads',
    pillar: 'marketing',
    workAnchor: 'marketing',
    posts: ['qatar-digital-marketing-small-business', 'saudi-small-business-digital-checklist'],
    serviceType: 'Paid advertising management',
    nav: 'Google and Meta ads',
    seoTitle: 'Google Ads & Meta Ads Management in the UAE | DeepTek',
    description:
      'Google Ads, Instagram, Facebook, TikTok, LinkedIn and YouTube campaigns for businesses in the UAE and GCC, with conversion tracking and plain monthly reports.',
    label: 'Google and Meta ads',
    heading: 'Google Ads and Meta ads management in the UAE.',
    answer:
      'DeepTek plans and manages paid ads for small businesses in the UAE and the GCC: Google Search and Maps ads, Instagram and Facebook ads, and TikTok, LinkedIn and YouTube campaigns where they fit. We set up conversion tracking first, keep the ad accounts in your name, and report each month on the calls, messages and leads the budget produced.',
    whatLabel: 'In plain words',
    whatHeading: 'How paid ads work for a small business.',
    what: [
      'Paid ads put your business in front of people right away, instead of waiting for search rankings or followers to grow. You pay the platform for clicks or views; we plan, build and manage the campaigns.',
      'Google ads reach people who are already searching, such as “dentist near me” or “catering in Sharjah”. Instagram, Facebook and TikTok ads reach people while they scroll, which suits food, fashion, beauty and offers. LinkedIn suits business buyers. Many small businesses start with one platform and a modest test budget.',
      'Before spending, we make sure every call, WhatsApp chat and form is counted. That way you can see what each campaign brings in and stop what does not work.',
    ],
    included: [
      { title: 'Tracking first', body: 'Conversion tracking for calls, WhatsApp clicks, forms and bookings, set up before the first campaign.' },
      { title: 'Google Search and Maps ads', body: 'Campaigns for people already searching for what you sell, in your area.' },
      { title: 'Instagram and Facebook ads', body: 'Image, Reels and click-to-WhatsApp campaigns aimed at the right areas and audiences.' },
      { title: 'TikTok, LinkedIn and YouTube', body: 'Added when your customers are there and the budget allows.' },
      { title: 'Retargeting', body: 'Reminders for people who visited your site or engaged with your posts, with frequency kept sensible.' },
      { title: 'Ad creative and landing pages', body: 'Ad visuals, copy in English and Arabic, and landing pages that match the ad.' },
    ],
    forWho: [
      { title: 'Restaurants and cafes', body: 'Nearby reach, delivery and booking campaigns, and seasonal offers.' },
      { title: 'Clinics, salons and gyms', body: 'Booking-focused search and social ads, within the rules for health and beauty advertising.' },
      { title: 'Real estate and services', body: 'Lead campaigns with forms or WhatsApp, followed up quickly by your team or an automation.' },
      { title: 'Retail and e-commerce', body: 'Product and catalogue campaigns tracked from ad to sale.' },
    ],
    steps: [
      { title: 'Free account review', body: 'We review any existing ads, tracking and landing pages and tell you what is wasting budget.' },
      { title: 'Plan and fee', body: 'You get a written plan with platforms, test budget and our fixed management fee.' },
      { title: 'Launch and test', body: 'We launch small, test audiences and messages, and move budget to what works.' },
      { title: 'Monthly report', body: 'You see spend, results and cost per lead in one plain report, with next steps.' },
    ],
    areas: 'DeepTek manages campaigns from Ajman for businesses anywhere in the UAE. Ad accounts stay in your name, so where you are makes no difference: we can run a Google Maps campaign for one branch in Ajman or separate campaigns for Saudi Arabia, Qatar, Kuwait, Bahrain and Oman, each in the right language.',
    faqs: [
      {
        q: 'Should a small business start with Google Ads or Instagram ads?',
        a: 'Start with Google ads when people already search for what you offer, such as repairs, clinics or catering. Start with Instagram and Facebook ads when your product is visual or impulse-led, such as food, fashion and beauty. We often test both with a small budget and keep the one that brings cheaper enquiries.',
      },
      {
        q: 'Who owns the ad accounts and the data?',
        a: 'You do. Ad accounts are created in your business name or connected to it, and the ad budget is paid by you directly to Google, Meta or the other platform. We are added as managers.',
      },
      {
        q: 'How much budget do I need for ads in the UAE?',
        a: 'It depends on your area, your competitors and the platform. We suggest a test budget in the written plan, based on your goals, and we never ask you to commit to a large spend before the first results.',
      },
      {
        q: 'Can you run ads in Arabic and in other GCC countries?',
        a: 'Yes. We write ads in Arabic and English and can target each GCC country, city and language separately.',
      },
      {
        q: 'Do you guarantee results from paid ads?',
        a: 'No one can honestly guarantee a number of leads. What we promise is clear tracking, careful testing and a monthly report that shows exactly what the budget produced.',
      },
    ],
  },
  {
    slug: 'seo',
    pillar: 'marketing',
    workAnchor: 'marketing',
    posts: ['local-seo-checklist-uae-small-business'],
    serviceType: 'Search engine optimisation',
    nav: 'SEO and Google Maps',
    seoTitle: 'SEO, Local SEO & Google Maps in the UAE | DeepTek',
    description:
      'SEO for small businesses in the UAE and GCC: local SEO, Google Business Profile, technical SEO, content and visibility in AI answers, in English and Arabic.',
    label: 'SEO and Google Maps',
    heading: 'SEO and Google Maps visibility in the UAE.',
    answer:
      'DeepTek helps small businesses in the UAE and the GCC get found on Google Search, Google Maps and AI answer tools such as Google AI Overviews and ChatGPT. We fix the technical basics, set up and manage your Google Business Profile, improve your pages and content in English and Arabic, and report monthly on searches, calls and visits.',
    whatLabel: 'In plain words',
    whatHeading: 'What SEO means for a small business.',
    what: [
      'Search engine optimisation (SEO) is the work that helps your business appear when people search for what you offer, without paying for each click. For local businesses the most important part is often Google Maps: your Google Business Profile, its details, photos and reviews.',
      'The rest is your website: pages that load fast, explain each service clearly, answer real customer questions and show where you work. Search engines and AI answer tools both rely on this. Google says its AI features use the same systems as normal search, so there is no special trick for AI answers; clear, accurate and original pages are what count.',
      'SEO takes time. Fixes to your profile and pages can help within weeks, while competitive searches usually take months of steady work. We explain progress honestly every month.',
    ],
    included: [
      { title: 'Google Business Profile', body: 'Complete and correct details, categories, photos, posts and help replying to reviews.' },
      { title: 'Local SEO', body: 'Consistent name, address and phone across directories, and pages that show the areas you serve.' },
      { title: 'Technical SEO', body: 'Speed, mobile, indexing, structured data and sitemaps checked and fixed.' },
      { title: 'Content and service pages', body: 'Clear pages and articles that answer what customers ask, in English and Arabic.' },
      { title: 'AI search visibility', body: 'Accurate company facts and answer-first pages that Google AI Overviews, ChatGPT and other tools can quote.' },
      { title: 'E-commerce SEO', body: 'Product and category pages, product data and feeds for online stores.' },
    ],
    forWho: [
      { title: 'Restaurants, cafes and salons', body: 'Google Maps visibility, photos, reviews and opening hours that are always right.' },
      { title: 'Clinics and professional services', body: 'Service pages that answer patient and client questions clearly and accurately.' },
      { title: 'Retail and e-commerce', body: 'Category and product pages that rank for what shoppers search.' },
      { title: 'Businesses serving several emirates', body: 'One honest “where we work” approach, without copy-paste city pages that search engines treat as spam.' },
    ],
    steps: [
      { title: 'Free SEO check', body: 'We check your profile, site and competitors and send a short list of priorities.' },
      { title: 'Plan and monthly price', body: 'You get a written plan and a fixed monthly price, or a one-off price for a set-up project.' },
      { title: 'Fix and build', body: 'We fix the basics first, then improve pages, content and listings month by month.' },
      { title: 'Monthly report', body: 'You see searches, calls, direction requests and enquiries from search, in plain words.' },
    ],
    areas: 'We do SEO from our office in Ajman for businesses across the UAE and the GCC. Local search depends on your real address, so we set up your Google Business Profile for the area you actually serve and never create fake locations. Website and content work is done online for clients in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.',
    faqs: [
      {
        q: 'How long does SEO take to work in the UAE?',
        a: 'Google Business Profile and website fixes can help within a few weeks. Ranking for competitive searches such as “digital marketing agency Dubai” usually takes several months of steady work. No one can honestly promise a position on Google.',
      },
      {
        q: 'What is local SEO?',
        a: 'Local SEO helps your business show up for nearby searches, such as “cafe near me” or “IT support Sharjah”, mainly on Google Maps. It combines a complete Google Business Profile, genuine reviews, consistent contact details and a website that shows where you work.',
      },
      {
        q: 'How do I appear in Google AI Overviews and ChatGPT answers?',
        a: 'There is no separate trick. Google says its AI features rely on the same ranking systems as normal search. Clear, accurate, original pages, a complete business profile and consistent company details across the web give AI tools something trustworthy to quote.',
      },
      {
        q: 'Do you build backlinks?',
        a: 'We do not buy links or use link schemes, which break Google’s rules. We help you earn genuine mentions through directory listings, partners, local associations and useful content.',
      },
      {
        q: 'Can you do SEO in Arabic?',
        a: 'Yes. We research how customers search in Arabic and write the Arabic pages in Arabic from the start, using the words people type into Google.',
      },
    ],
  },
  {
    slug: 'creative-media',
    pillar: 'creative',
    workAnchor: 'marketing',
    posts: [],
    serviceType: 'Creative media, branding and design',
    nav: 'Creative media',
    seoTitle: 'Creative Media: Branding, Design & Video, UAE | DeepTek',
    description:
      'Branding, logo and graphic design, social media content, photography, video and AI visuals for businesses in Ajman, Dubai and the GCC, in English and Arabic.',
    label: 'Creative media',
    heading: 'Branding, design and content for businesses in the UAE.',
    answer:
      'DeepTek’s creative media team builds brands and the content that keeps them visible: logos and visual identities, graphic design for print and digital, social media content, photography, video and AI-generated visuals. Work is delivered in English and Arabic by one accountable team managed by DeepTek, from the first logo sketch to the posts you publish every week.',
    whatLabel: 'In plain words',
    whatHeading: 'Why branding and content belong together.',
    what: [
      'A brand is how customers recognise and remember you: your name, logo, colours, tone of voice and the way your menu, signs and posts look. When these match everywhere, a small business looks established and trustworthy.',
      'Most businesses then need a steady flow of content to stay visible: social posts, Reels, product photos, flyers, menus and presentations. Having the same team design the brand and produce the content keeps everything consistent and saves you briefing several suppliers.',
      'We also use AI tools for product visuals and short videos where they save time and cost. AI-generated work is always labelled honestly, and we never use a real person’s face or voice without written consent.',
    ],
    included: [
      { title: 'Branding and logo design', body: 'Brand strategy, naming support, logo design and redesign, visual identity and brand guidelines.' },
      { title: 'Graphic design', body: 'Social media designs, ads, flyers, brochures, company profiles, menus, catalogues, packaging and signage.' },
      { title: 'Social media content', body: 'Monthly posts, Reels and Stories designed and written in English and Arabic.' },
      { title: 'Photography', body: 'Product, food, corporate and property photography for websites, menus and social media.' },
      { title: 'Video and Reels', body: 'Short-form video, Reels, corporate and product videos, editing, motion graphics and logo animation.' },
      { title: 'AI visuals and video', body: 'AI product visuals, AI ads and presenter videos, clearly labelled and checked by a person.' },
    ],
    forWho: [
      { title: 'New businesses and startups', body: 'A complete brand kit, from logo to business cards and social templates, ready for launch.' },
      { title: 'Restaurants and cafes', body: 'Logos, menus, food photography, signage and a steady flow of social content.' },
      { title: 'Fashion, perfume and retail', body: 'Product photos, packaging and labels, campaign visuals and AI product imagery.' },
      { title: 'Trading and contracting companies', body: 'Company profiles, presentations, stationery and a refreshed corporate identity.' },
    ],
    steps: [
      { title: 'Free brief call', body: 'We learn about your business, your customers and what you need first.' },
      { title: 'Proposal and price', body: 'You get a written scope with deliverables, timeline and a fixed price or a monthly package.' },
      { title: 'Concepts and revisions', body: 'You review first concepts and agreed rounds of changes before anything is final.' },
      { title: 'Files and handover', body: 'You receive final files in the formats you need, and you own them.' },
    ],
    areas: 'Our creative work is managed from Ajman. Design and editing are delivered online anywhere in the GCC, while photo and video shoots happen at your location in the UAE or are arranged per project in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman.',
    faqs: [
      {
        q: 'What is included in a brand identity?',
        a: 'Usually a logo with its variations, colours, fonts, simple rules for using them, and the first items you need, such as business cards, social media templates and a letterhead. The exact list is agreed in the written scope.',
      },
      {
        q: 'Do I own the logo and designs?',
        a: 'Yes. Once the project is paid, the final files and the rights to use them belong to your business.',
      },
      {
        q: 'Do you design in Arabic and English?',
        a: 'Yes. We design bilingual logos, menus, brochures and social content with proper Arabic typography and right-to-left layouts.',
      },
      {
        q: 'Do you use AI for images and video?',
        a: 'Where it helps, for example for product visuals or quick ad variations. Every AI result is checked by a person, labelled honestly, and never uses a real person’s likeness without written consent.',
      },
      {
        q: 'How long does a logo or brand identity take?',
        a: 'A logo and starter kit usually takes a few weeks, depending on feedback rounds. A full brand identity with guidelines and many items takes longer. You get a timeline in the written scope.',
      },
    ],
  },
];

export const arPhase1: ServicePage[] = [
  {
    ...enPhase1[0],
    nav: 'إدارة وسائل التواصل',
    seoTitle: 'إدارة التواصل الاجتماعي في دبي وعجمان والإمارات | DeepTek',
    description:
      'إدارة حسابات التواصل الاجتماعي للشركات الصغيرة في الإمارات والخليج: خطط محتوى ومنشورات وريلز وقصص بالعربية والإنجليزية، وتجهيز الحسابات وتقارير شهرية.',
    label: 'إدارة وسائل التواصل',
    heading: 'إدارة حسابات التواصل الاجتماعي للشركات في الإمارات.',
    answer:
      'تدير DeepTek حسابات إنستغرام وفيسبوك وتيك توك ولينكدإن للشركات الصغيرة في الإمارات والخليج. نخطط جدول محتوى شهرياً، ونصمم ونكتب المنشورات والريلز والقصص بالعربية والإنجليزية، وننشرها في موعدها، ونرفع تقريراً شهرياً بما جلب الرسائل والمكالمات والزيارات.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'ماذا تشمل إدارة وسائل التواصل.',
    what: [
      'إدارة وسائل التواصل تعني أن هناك من يتولى حساباتك أسبوعاً بعد أسبوع: يقرر ماذا يُنشر، وينتجه، وينشره في وقته، ويرد على التفاعل. والصعب لمعظم الشركات الصغيرة هو الحفاظ على هذا الإيقاع مع إدارة العمل اليومي.',
      'نبدأ من عملائك: ماذا يسألون، وماذا يشاهدون قبل الشراء، وأي منصة يستخدمون. المقهى يحتاج عادة إنستغرام وتيك توك، والشركة التجارية لينكدإن، والعيادة إنستغرام و Google. ثم نبني خطة شهرية بسيطة تجمع بين المنشورات المفيدة ولقطات من خلف الكواليس والعروض.',
      'كل شهر ترى ما نُشر وما نتج عنه: الرسائل والمكالمات والحجوزات والزيارات، إلى جانب الإعجابات والوصول. أما الترويج المدفوع فاختياري ونخطط له بشكل منفصل في صفحة الإعلانات.',
    ],
    included: [
      { title: 'تجهيز الحسابات وترتيبها', body: 'ملفات مكتملة بالاسم والنبذة وأزرار التواصل والقصص المميزة والروابط، على المنصات المناسبة لك.' },
      { title: 'جدول محتوى شهري', body: 'خطة للمنشورات والريلز والقصص نتفق عليها معك قبل بداية الشهر.' },
      { title: 'التصميم وكتابة النصوص', body: 'تصاميم بأسلوب علامتك، ونصوص تُكتب بالعربية والإنجليزية كلٌّ على حدة.' },
      { title: 'الريلز والفيديو القصير', body: 'فيديوهات قصيرة مُعدّة للريلز وتيك توك وشورتس من تصويرك أو تصويرنا.' },
      { title: 'النشر والتفاعل', body: 'نشر في المواعيد المحددة، مع الرد على التعليقات والرسائل أو تحويلها إلى فريقك.' },
      { title: 'تقرير شهري', body: 'تقرير واحد واضح عن الوصول والرسائل والمكالمات والحجوزات، وما سنغيره الشهر القادم.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي', body: 'أبرز الأطباق والأصناف الجديدة والعروض وريلز تدفع الناس للزيارة هذا الأسبوع.' },
      { title: 'الصالونات والسبا والعيادات', body: 'معلومات قبل الحجز وتعريف بالفريق وروابط الحجز، ضمن قواعد الإعلان في قطاعك.' },
      { title: 'التجزئة والأزياء والعطور', body: 'منشورات المنتجات وحملات رمضان والعيد وفترات التخفيضات وأزرار الطلب عبر واتساب.' },
      { title: 'الشركات التجارية والخدمات المهنية', body: 'محتوى لينكدإن يشرح ما تقدمه ويبني الثقة مع عملاء الشركات.' },
    ],
    steps: [
      { title: 'مراجعة مجانية', body: 'نراجع حساباتك الحالية ومنافسيك وعملاءك ونخبرك بما يجب إصلاحه أولاً.' },
      { title: 'خطة وسعر شهري', body: 'تحصل على خطة مكتوبة بالمنصات وعدد المنشورات شهرياً وسعر شهري ثابت.' },
      { title: 'الإنتاج والنشر', body: 'ننتج محتوى الشهر، وتوافق عليه، ثم ننشره في مواعيده.' },
      { title: 'التقرير والتحسين', body: 'نرفع النتائج كل شهر ونعدّل الخطة.' },
    ],
    areas: 'ندير الحسابات من مكتبنا في عجمان. نخطط للمحتوى ونعتمده معك عبر الإنترنت، وعندما يحتاج منشور إلى صور أو فيديو جديد نرتب التصوير في موقعك داخل الإمارات. أما حسابات الشركات في السعودية وقطر والكويت والبحرين وعُمان فندير عملها بالكامل عبر الإنترنت، بنصوص مكتوبة لعملاء كل بلد.',
    faqs: [
      {
        q: 'ما منصات التواصل التي تناسب شركة صغيرة في الإمارات؟',
        a: 'المنصات التي يستخدمها عملاؤك. للمطاعم والمقاهي والصالونات والمتاجر غالباً إنستغرام، مع تيك توك وفيسبوك كإضافة. ولشركات الأعمال يكون لينكدإن هو الأهم. ننصح بمنصتين أو ثلاث تُدار جيداً بدلاً من كل المنصات بشكل ضعيف.',
      },
      {
        q: 'هل تنتجون المحتوى بالعربية والإنجليزية؟',
        a: 'نعم. نكتب النصوص والعبارات على الفيديو باللغتين، والعربية مكتوبة لجمهور الخليج وليست ترجمة حرفية.',
      },
      {
        q: 'هل أحتاج إلى تصريح معلن لنشر عروض على حساب شركتي؟',
        a: 'يشترط مجلس الإمارات للإعلام تصريح معلن لمن يروّجون للمنتجات على وسائل التواصل. والشركات التي تروّج لمنتجاتها على حساباتها الخاصة معفاة وفق القواعد المنشورة، لكن المؤثرين الذين تدفع لهم أو تهديهم منتجات يحتاجون إلى تصريح. نتحقق من ذلك قبل أي تعاون.',
      },
      {
        q: 'كم تكلف إدارة وسائل التواصل؟',
        a: 'يعتمد ذلك على المنصات وعدد المنشورات والفيديوهات التي تحتاجها شهرياً. تحصل على سعر شهري ثابت بعد مراجعة مجانية، دون التزام طويل.',
      },
      {
        q: 'هل تجلب وسائل التواصل العملاء فوراً؟',
        a: 'المحتوى غير المدفوع يبني الثقة والمعرفة بعلامتك خلال أسابيع وأشهر. وإن كنت تحتاج استفسارات بسرعة، نضيف حملة مدفوعة صغيرة ونتتبع نتائجها من الأسبوع الأول.',
      },
    ],
  },
  {
    ...enPhase1[1],
    nav: 'إعلانات Google و Meta',
    seoTitle: 'إدارة إعلانات Google و Meta في الإمارات | DeepTek',
    description:
      'إعلانات Google وإنستغرام وفيسبوك وتيك توك ولينكدإن ويوتيوب للشركات الصغيرة في الإمارات والخليج، مع تتبع التحويلات وتقارير شهرية واضحة.',
    label: 'إعلانات Google و Meta',
    heading: 'إدارة إعلانات Google و Meta في الإمارات.',
    answer:
      'تخطط DeepTek وتدير الإعلانات المدفوعة للشركات الصغيرة في الإمارات والخليج: إعلانات بحث Google وخرائط Google، وإعلانات إنستغرام وفيسبوك، وحملات تيك توك ولينكدإن ويوتيوب عندما تناسب نشاطك. نجهز تتبع التحويلات أولاً، ونبقي الحسابات الإعلانية باسمك، ونرفع تقريراً شهرياً بالمكالمات والرسائل والعملاء المحتملين الذين جلبتهم الميزانية.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'كيف تعمل الإعلانات المدفوعة لشركة صغيرة.',
    what: [
      'الإعلانات المدفوعة تضع شركتك أمام الناس فوراً، بدلاً من انتظار تحسن ترتيبك في البحث أو زيادة المتابعين. تدفع للمنصة مقابل النقرات أو المشاهدات، ونحن نخطط الحملات ونبنيها وندير أداءها.',
      'إعلانات Google تصل إلى من يبحثون فعلاً، مثل "طبيب أسنان قريب مني" أو "تموين حفلات في الشارقة". وإعلانات إنستغرام وفيسبوك وتيك توك تصل إلى الناس أثناء التصفح، وتناسب الطعام والأزياء والتجميل والعروض. ولينكدإن يناسب عملاء الشركات. وكثير من الشركات الصغيرة تبدأ بمنصة واحدة وميزانية تجريبية معتدلة.',
      'قبل الإنفاق نتأكد من احتساب كل مكالمة ومحادثة واتساب ونموذج، لترى ما تجلبه كل حملة وتوقف ما لا ينجح.',
    ],
    included: [
      { title: 'التتبع أولاً', body: 'تتبع التحويلات للمكالمات ونقرات واتساب والنماذج والحجوزات، قبل أول حملة.' },
      { title: 'إعلانات بحث وخرائط Google', body: 'حملات لمن يبحثون فعلاً عما تبيعه في منطقتك.' },
      { title: 'إعلانات إنستغرام وفيسبوك', body: 'حملات بالصور والريلز والنقر للمراسلة عبر واتساب، موجهة إلى المناطق والجمهور المناسبين.' },
      { title: 'تيك توك ولينكدإن ويوتيوب', body: 'نضيفها عندما يكون عملاؤك هناك وتسمح الميزانية.' },
      { title: 'إعادة الاستهداف', body: 'تذكير من زار موقعك أو تفاعل مع منشوراتك، بتكرار معقول.' },
      { title: 'تصاميم الإعلانات وصفحات الهبوط', body: 'تصاميم ونصوص إعلانية بالعربية والإنجليزية وصفحات هبوط مطابقة للإعلان.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي', body: 'الوصول إلى القريبين وحملات التوصيل والحجز والعروض الموسمية.' },
      { title: 'العيادات والصالونات والنوادي الرياضية', body: 'إعلانات بحث وتواصل تركز على الحجز، ضمن قواعد إعلانات الصحة والتجميل.' },
      { title: 'العقارات والخدمات', body: 'حملات لجذب العملاء المحتملين عبر النماذج أو واتساب، مع متابعة سريعة من فريقك أو عبر الأتمتة.' },
      { title: 'التجزئة والتجارة الإلكترونية', body: 'حملات المنتجات والكتالوج متتبعة من الإعلان حتى البيع.' },
    ],
    steps: [
      { title: 'مراجعة مجانية للحساب', body: 'نراجع إعلاناتك الحالية والتتبع وصفحات الهبوط ونخبرك بما يهدر الميزانية.' },
      { title: 'خطة ورسوم', body: 'تحصل على خطة مكتوبة بالمنصات والميزانية التجريبية ورسوم إدارة ثابتة.' },
      { title: 'الإطلاق والاختبار', body: 'نبدأ بحجم صغير، ونختبر الجمهور والرسائل، وننقل الميزانية إلى ما ينجح.' },
      { title: 'تقرير شهري', body: 'ترى الإنفاق والنتائج وتكلفة العميل المحتمل في تقرير واحد واضح مع الخطوات التالية.' },
    ],
    areas: 'ندير الحملات من عجمان للشركات في أي مكان في الإمارات. تبقى حسابات الإعلانات باسمك، لذلك لا يهم موقعك: يمكننا تشغيل حملة على خرائط جوجل لفرع واحد في عجمان، أو حملات منفصلة للسعودية وقطر والكويت والبحرين وعُمان، كل منها باللغة المناسبة.',
    faqs: [
      {
        q: 'هل تبدأ الشركة الصغيرة بإعلانات Google أم إنستغرام؟',
        a: 'ابدأ بإعلانات Google عندما يبحث الناس فعلاً عما تقدمه، مثل الصيانة والعيادات والتموين. وابدأ بإعلانات إنستغرام وفيسبوك عندما يكون منتجك بصرياً أو قرار شرائه سريعاً، مثل الطعام والأزياء والتجميل. وغالباً نختبر الاثنين بميزانية صغيرة ونستمر في الأقل تكلفة لكل استفسار.',
      },
      {
        q: 'من يملك الحسابات الإعلانية والبيانات؟',
        a: 'أنت. تُنشأ الحسابات الإعلانية باسم شركتك أو تُربط بها، وتدفع الميزانية الإعلانية مباشرة إلى Google أو Meta أو المنصة الأخرى، ونُضاف نحن كمديرين.',
      },
      {
        q: 'كم ميزانية أحتاج للإعلانات في الإمارات؟',
        a: 'يعتمد ذلك على منطقتك ومنافسيك والمنصة. نقترح ميزانية تجريبية في الخطة المكتوبة حسب أهدافك، ولا نطلب منك الالتزام بإنفاق كبير قبل ظهور النتائج الأولى.',
      },
      {
        q: 'هل تديرون إعلانات بالعربية وفي دول خليجية أخرى؟',
        a: 'نعم. نكتب الإعلانات بالعربية والإنجليزية، ويمكننا استهداف كل دولة ومدينة ولغة في الخليج على حدة.',
      },
      {
        q: 'هل تضمنون نتائج الإعلانات المدفوعة؟',
        a: 'لا أحد يستطيع بصدق أن يضمن عدداً محدداً من العملاء. ما نلتزم به هو تتبع واضح واختبار دقيق وتقرير شهري يبين بالضبط ما حققته الميزانية.',
      },
    ],
  },
  {
    ...enPhase1[2],
    nav: 'تحسين البحث وخرائط Google',
    seoTitle: 'تحسين محركات البحث وخرائط Google في الإمارات | DeepTek',
    description:
      'تحسين محركات البحث للشركات الصغيرة في الإمارات والخليج: البحث المحلي و Google Business Profile والتحسين التقني والمحتوى والظهور في إجابات الذكاء الاصطناعي.',
    label: 'تحسين البحث وخرائط Google',
    heading: 'تحسين البحث والظهور على خرائط Google في الإمارات.',
    answer:
      'تساعد DeepTek الشركات الصغيرة في الإمارات والخليج على الظهور في بحث Google وخرائط Google وأدوات الإجابة بالذكاء الاصطناعي مثل ملخصات Google بالذكاء الاصطناعي (AI Overviews) و ChatGPT. نصلح الأساسيات التقنية، ونجهز ملفك على Google Business Profile ونديره، ونحسّن صفحاتك ومحتواك بالعربية والإنجليزية، ونرفع تقريراً شهرياً بعمليات البحث والمكالمات والزيارات.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'ماذا يعني تحسين البحث لشركة صغيرة.',
    what: [
      'تحسين محركات البحث (SEO) هو العمل الذي يساعد شركتك على الظهور عندما يبحث الناس عما تقدمه، دون الدفع مقابل كل نقرة. وللشركات المحلية يكون الجزء الأهم غالباً هو خرائط Google: ملفك على Google Business Profile وبياناته وصوره وتقييماته.',
      'والباقي هو موقعك: صفحات سريعة، تشرح كل خدمة بوضوح، وتجيب عن أسئلة العملاء الحقيقية، وتبيّن أين تعمل. وتعتمد محركات البحث وأدوات الإجابة بالذكاء الاصطناعي على ذلك معاً. وتقول Google إن ميزات الذكاء الاصطناعي لديها تستخدم أنظمة البحث العادي نفسها، فلا توجد حيلة خاصة لإجابات الذكاء الاصطناعي؛ المهم صفحات واضحة ودقيقة وأصلية.',
      'تحسين البحث يحتاج وقتاً. قد تساعد تحسينات الملف والصفحات خلال أسابيع، بينما تحتاج عمليات البحث التنافسية عادة أشهراً من العمل المنتظم. ونشرح التقدم بصراحة كل شهر.',
    ],
    included: [
      { title: 'Google Business Profile', body: 'بيانات مكتملة وصحيحة وفئات وصور ومنشورات ومساعدة في الرد على التقييمات.' },
      { title: 'البحث المحلي', body: 'اسم وعنوان وهاتف موحّد في الأدلة، وصفحات توضح المناطق التي تخدمها.' },
      { title: 'التحسين التقني', body: 'فحص وإصلاح السرعة والتوافق مع الجوال والفهرسة والبيانات المنظمة وخرائط الموقع.' },
      { title: 'المحتوى وصفحات الخدمات', body: 'صفحات ومقالات واضحة تجيب عما يسأله العملاء، بالعربية والإنجليزية.' },
      { title: 'الظهور في بحث الذكاء الاصطناعي', body: 'معلومات دقيقة عن شركتك وصفحات تبدأ بالإجابة يمكن أن تقتبسها Google و ChatGPT وغيرها.' },
      { title: 'تحسين المتاجر الإلكترونية', body: 'صفحات المنتجات والفئات وبيانات المنتجات للمتاجر الإلكترونية.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي والصالونات', body: 'ظهور على خرائط Google وصور وتقييمات ومواعيد عمل صحيحة دائماً.' },
      { title: 'العيادات والخدمات المهنية', body: 'صفحات خدمات تجيب عن أسئلة المرضى والعملاء بوضوح ودقة.' },
      { title: 'التجزئة والتجارة الإلكترونية', body: 'صفحات فئات ومنتجات تظهر فيما يبحث عنه المتسوقون.' },
      { title: 'الشركات التي تخدم أكثر من إمارة', body: 'طريقة صادقة لعرض مناطق عملك، دون صفحات مدن مكررة تعتبرها محركات البحث محتوى مزعجاً.' },
    ],
    steps: [
      { title: 'فحص مجاني', body: 'نفحص ملفك وموقعك ومنافسيك ونرسل لك قائمة قصيرة بالأولويات.' },
      { title: 'خطة وسعر شهري', body: 'تحصل على خطة مكتوبة وسعر شهري ثابت، أو سعر لمرة واحدة لمشروع تجهيز.' },
      { title: 'الإصلاح والبناء', body: 'نصلح الأساسيات أولاً، ثم نحسّن الصفحات والمحتوى والقوائم شهراً بعد شهر.' },
      { title: 'تقرير شهري', body: 'ترى عمليات البحث والمكالمات وطلبات الاتجاهات والاستفسارات من البحث بلغة واضحة.' },
    ],
    areas: 'نعمل على تحسين الظهور في البحث من مكتبنا في عجمان للشركات في الإمارات والخليج. يعتمد البحث المحلي على عنوانك الحقيقي، لذلك نجهز ملفك التجاري على جوجل للمنطقة التي تخدمها فعلاً، ولا ننشئ مواقع وهمية. أما أعمال الموقع والمحتوى فتتم عبر الإنترنت لعملائنا في السعودية وقطر والكويت والبحرين وعُمان.',
    faqs: [
      {
        q: 'كم يستغرق تحسين البحث ليظهر أثره في الإمارات؟',
        a: 'قد تساعد تحسينات Google Business Profile والموقع خلال بضعة أسابيع. أما الترتيب في عمليات البحث التنافسية مثل "وكالة تسويق رقمي في دبي" فيستغرق عادة عدة أشهر من العمل المنتظم. ولا يستطيع أحد بصدق أن يعدك بمركز محدد على Google.',
      },
      {
        q: 'ما هو البحث المحلي؟',
        a: 'يساعد البحث المحلي شركتك على الظهور في عمليات البحث القريبة، مثل "مقهى قريب مني" أو "دعم تقني في الشارقة"، وخاصة على خرائط Google. ويجمع بين ملف مكتمل على Google Business Profile وتقييمات حقيقية وبيانات تواصل موحدة وموقع يوضح أين تعمل.',
      },
      {
        q: 'كيف أظهر في إجابات Google بالذكاء الاصطناعي و ChatGPT؟',
        a: 'لا توجد حيلة منفصلة. تقول Google إن ميزات الذكاء الاصطناعي لديها تعتمد على أنظمة الترتيب نفسها في البحث العادي. والصفحات الواضحة والدقيقة والأصلية، والملف التجاري المكتمل، وبيانات الشركة الموحدة على الإنترنت، تمنح أدوات الذكاء الاصطناعي مصدراً موثوقاً تقتبس منه.',
      },
      {
        q: 'هل تبنون روابط خلفية؟',
        a: 'لا نشتري الروابط ولا نستخدم مخططات الروابط التي تخالف قواعد Google. نساعدك على كسب إشارات حقيقية عبر الأدلة والشركاء والجمعيات المحلية والمحتوى المفيد.',
      },
      {
        q: 'هل تحسّنون البحث باللغة العربية؟',
        a: 'نعم. ندرس كيف يبحث العملاء بالعربية، ونكتب الصفحات العربية بالعربية من البداية، بالكلمات التي يكتبها الناس في جوجل.',
      },
    ],
  },
  {
    ...enPhase1[3],
    nav: 'الإعلام الإبداعي',
    seoTitle: 'إعلام إبداعي: الهوية والتصميم والفيديو في الإمارات | DeepTek',
    description:
      'تصميم الهوية التجارية والشعارات والتصميم الجرافيكي ومحتوى التواصل والتصوير والفيديو والمرئيات بالذكاء الاصطناعي للشركات في عجمان ودبي والإمارات والخليج.',
    label: 'الإعلام الإبداعي',
    heading: 'الهوية والتصميم والمحتوى للشركات في الإمارات.',
    answer:
      'يبني فريق الإعلام الإبداعي في DeepTek العلامات التجارية والمحتوى الذي يبقيها حاضرة: الشعارات والهويات البصرية، والتصميم الجرافيكي للمطبوعات والمنصات الرقمية، ومحتوى التواصل الاجتماعي، والتصوير، والفيديو، والمرئيات المُنتجة بالذكاء الاصطناعي. يُسلَّم العمل بالعربية والإنجليزية عبر فريق واحد مسؤول تديره DeepTek، من أول رسم للشعار إلى المنشورات التي تنشرها كل أسبوع.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'لماذا تتكامل الهوية التجارية مع المحتوى.',
    what: [
      'العلامة التجارية هي الطريقة التي يتعرف بها العملاء عليك ويتذكرونك: اسمك وشعارك وألوانك وأسلوب كلامك وشكل قائمتك ولافتاتك ومنشوراتك. وعندما تتطابق في كل مكان، تبدو الشركة الصغيرة راسخة وجديرة بالثقة.',
      'وتحتاج معظم الشركات بعد ذلك إلى تدفق ثابت من المحتوى لتبقى حاضرة: منشورات وريلز وصور منتجات ومنشورات دعائية وقوائم طعام وعروض تقديمية. وعندما يصمم الفريق نفسه الهوية وينتج المحتوى، يبقى كل شيء متناسقاً وتوفر على نفسك التعامل مع عدة موردين.',
      'ونستخدم أدوات الذكاء الاصطناعي لمرئيات المنتجات والفيديوهات القصيرة عندما توفر الوقت والتكلفة. ويُوسم العمل المُنتج بالذكاء الاصطناعي دائماً بوضوح، ولا نستخدم وجه أو صوت شخص حقيقي دون موافقة مكتوبة.',
    ],
    included: [
      { title: 'الهوية التجارية والشعار', body: 'استراتيجية العلامة والمساعدة في التسمية وتصميم الشعار وتجديده والهوية البصرية ودليل العلامة.' },
      { title: 'التصميم الجرافيكي', body: 'تصاميم التواصل والإعلانات والمنشورات والكتيبات وملفات الشركات وقوائم الطعام والكتالوجات والتغليف واللافتات.' },
      { title: 'محتوى التواصل الاجتماعي', body: 'منشورات وريلز وقصص شهرية مصممة ومكتوبة بالعربية والإنجليزية.' },
      { title: 'التصوير', body: 'تصوير المنتجات والطعام والشركات والعقارات للمواقع وقوائم الطعام ووسائل التواصل.' },
      { title: 'الفيديو والريلز', body: 'فيديو قصير وريلز وفيديوهات للشركات والمنتجات ومونتاج وموشن جرافيك وتحريك الشعار.' },
      { title: 'المرئيات والفيديو بالذكاء الاصطناعي', body: 'مرئيات منتجات وإعلانات وفيديوهات مقدّم بالذكاء الاصطناعي، موسومة بوضوح ويراجعها شخص.' },
    ],
    forWho: [
      { title: 'الشركات الجديدة والناشئة', body: 'هوية متكاملة من الشعار إلى بطاقات العمل وقوالب التواصل، جاهزة للإطلاق.' },
      { title: 'المطاعم والمقاهي', body: 'شعارات وقوائم طعام وتصوير أطباق ولافتات وتدفق ثابت من محتوى التواصل.' },
      { title: 'الأزياء والعطور والتجزئة', body: 'صور المنتجات والتغليف والملصقات ومرئيات الحملات وصور المنتجات بالذكاء الاصطناعي.' },
      { title: 'الشركات التجارية والمقاولات', body: 'ملفات تعريف الشركة والعروض التقديمية والقرطاسية وتجديد الهوية المؤسسية.' },
    ],
    steps: [
      { title: 'مكالمة مجانية للتعريف', body: 'نتعرف على نشاطك وعملائك وما تحتاجه أولاً.' },
      { title: 'عرض وسعر', body: 'تحصل على نطاق عمل مكتوب بالمخرجات والجدول الزمني وسعر ثابت أو باقة شهرية.' },
      { title: 'المقترحات والتعديلات', body: 'تراجع المقترحات الأولى وجولات التعديل المتفق عليها قبل الاعتماد النهائي.' },
      { title: 'الملفات والتسليم', body: 'تستلم الملفات النهائية بالصيغ التي تحتاجها، وتكون ملكاً لك.' },
    ],
    areas: 'ندير الأعمال الإبداعية من عجمان. يُسلَّم التصميم والمونتاج عبر الإنترنت إلى أي مكان في الخليج، أما جلسات التصوير الفوتوغرافي والفيديو فتتم في موقعك داخل الإمارات، أو نرتبها حسب المشروع في السعودية وقطر والكويت والبحرين وعُمان.',
    faqs: [
      {
        q: 'ماذا تشمل الهوية التجارية؟',
        a: 'عادة شعار بأشكاله المختلفة، وألوان وخطوط، وقواعد بسيطة لاستخدامها، وأول ما تحتاجه من مواد مثل بطاقات العمل وقوالب التواصل الاجتماعي والورق الرسمي. والقائمة الدقيقة يُتفق عليها في نطاق العمل المكتوب.',
      },
      {
        q: 'هل أملك الشعار والتصاميم؟',
        a: 'نعم. بعد سداد قيمة المشروع تصبح الملفات النهائية وحقوق استخدامها ملكاً لشركتك.',
      },
      {
        q: 'هل تصممون بالعربية والإنجليزية؟',
        a: 'نعم. نصمم شعارات وقوائم طعام وكتيبات ومحتوى تواصل بلغتين، بخطوط عربية سليمة وتخطيط صحيح من اليمين إلى اليسار.',
      },
      {
        q: 'هل تستخدمون الذكاء الاصطناعي للصور والفيديو؟',
        a: 'عندما يفيد، مثل مرئيات المنتجات أو النسخ السريعة من الإعلانات. يراجع شخص كل نتيجة، وتُوسم بوضوح، ولا نستخدم ملامح شخص حقيقي دون موافقة مكتوبة.',
      },
      {
        q: 'كم يستغرق تصميم الشعار أو الهوية التجارية؟',
        a: 'الشعار مع المواد الأساسية يستغرق عادة بضعة أسابيع حسب جولات الملاحظات. أما الهوية الكاملة مع الدليل ومواد كثيرة فتستغرق وقتاً أطول. وتحصل على جدول زمني في نطاق العمل المكتوب.',
      },
    ],
  },
];
