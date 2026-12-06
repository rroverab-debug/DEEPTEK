// Phase 2 service pages, part B (December 2026): Photography, Video
// production and Mobile apps.
// Same rules as service-pages.ts: answer first, no invented numbers, prices,
// clients or reviews; one accountable team managed by DeepTek, no staff counts.
// Regulated items are stated as rules, not promises: drone filming needs the
// required permits, and people are photographed or filmed only with consent.
// The Arabic copy needs a native speaker's review before launch.
import type { ServicePage } from './service-pages';

const areasEn = (what: string) =>
  `DeepTek is based in Ajman, United Arab Emirates, and ${what} for businesses in Dubai, Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. Most of the work is planned and delivered online, so we also work with businesses in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman, in English and Arabic.`;
const areasAr = (what: string) =>
  `مقر DeepTek في عجمان بدولة الإمارات العربية المتحدة، و${what} للشركات في دبي والشارقة وعجمان وأبوظبي ورأس الخيمة والفجيرة وأم القيوين والعين. ومعظم العمل يُخطَّط ويُنفَّذ عبر الإنترنت، لذلك نعمل أيضاً مع الشركات في السعودية وقطر والكويت والبحرين وعُمان، بالعربية والإنجليزية.`;

// Shoots happen in person, so the photo and video pages name the UAE first.
const shootAreasEn = (what: string) =>
  `DeepTek is based in Ajman, United Arab Emirates, and ${what} for businesses in Dubai, Sharjah, Ajman, Abu Dhabi, Ras Al Khaimah, Fujairah, Umm Al Quwain and Al Ain. Shoots elsewhere in the GCC can be arranged per project, and editing, AI visuals and post-production can be delivered online anywhere.`;
const shootAreasAr = (what: string) =>
  `مقر DeepTek في عجمان بدولة الإمارات العربية المتحدة، و${what} للشركات في دبي والشارقة وعجمان وأبوظبي ورأس الخيمة والفجيرة وأم القيوين والعين. ويمكن ترتيب التصوير في دول الخليج الأخرى حسب المشروع، أما المونتاج والمرئيات بالذكاء الاصطناعي والمعالجة فتُسلَّم عبر الإنترنت إلى أي مكان.`;

export const enPhase2b: ServicePage[] = [
  {
    slug: 'photography',
    pillar: 'creative',
    workAnchor: 'marketing',
    posts: [],
    serviceType: 'Commercial photography',
    nav: 'Photography',
    seoTitle: 'Product, Food & Commercial Photography in Ajman, Dubai & the UAE | DeepTek',
    description:
      'Product, food, e-commerce, corporate, interior and event photography for businesses in Ajman, Dubai and across the UAE, edited and delivered ready for web, social media and print.',
    label: 'Photography',
    heading: 'Commercial photography for businesses in the UAE.',
    answer:
      'DeepTek arranges commercial photography for businesses in the UAE: product and e-commerce photos, food and menu photography, corporate headshots and team photos, interiors and real estate, and event coverage. Every shoot is planned around where the photos will be used, then edited and delivered ready for your website, social media, delivery apps and print.',
    whatLabel: 'In plain words',
    whatHeading: 'Photos that do the selling for you.',
    what: [
      'Customers judge a product, a dish or a business by its photos before they read anything. Clear, consistent photos make a small business look trustworthy and help listings, menus and ads work harder.',
      'We plan each shoot with you first: the shot list, the style, the props and where each photo will be used, from a square Instagram post to a delivery-app banner. Then we shoot at your location or in a studio and edit every image to match your brand.',
      'People are photographed only with their permission, and we follow the rules of each location. Where it helps, real photos can be extended with AI scenes for seasons and campaigns, always starting from your real product.',
    ],
    included: [
      { title: 'Product and e-commerce photos', body: 'Clean white-background shots, detail shots and styled product photos for online stores and marketplaces.' },
      { title: 'Food and menu photography', body: 'Dishes, drinks and menu photos for menus, delivery apps and social media.' },
      { title: 'Corporate and headshots', body: 'Team photos, founder portraits and headshots for your website and LinkedIn.' },
      { title: 'Interiors and real estate', body: 'Shops, restaurants, offices and properties photographed in good light.' },
      { title: 'Events', body: 'Launches, openings and corporate events, with fast delivery of selected photos.' },
      { title: 'Editing and delivery', body: 'Colour correction, retouching and sizes for web, social, delivery apps and print.' },
    ],
    forWho: [
      { title: 'Restaurants and cafes', body: 'Menu and delivery-app photos that make people want to order.' },
      { title: 'Online stores and retail', body: 'Consistent product photos for your store, Amazon or Noon listings.' },
      { title: 'Perfume, fashion and beauty', body: 'Styled product and campaign photos for launches and seasons.' },
      { title: 'Companies and real estate', body: 'Team photos, offices and properties for websites and profiles.' },
    ],
    steps: [
      { title: 'Brief and shot list', body: 'We agree what to shoot, the style and where each photo will be used.' },
      { title: 'Quote', body: 'A fixed price for the shoot, the number of edited photos and the delivery time.' },
      { title: 'Shoot', body: 'At your location or a studio, with styling and props as agreed.' },
      { title: 'Edit and deliver', body: 'You choose from the shoot, and we deliver edited photos in every size you need.' },
    ],
    areas: shootAreasEn('arranges photography'),
    faqs: [
      {
        q: 'How much does product or food photography cost?',
        a: 'It depends on the number of products or dishes, the styling and the location. After a short brief you get a fixed price for the shoot and the number of edited photos.',
      },
      {
        q: 'Can you shoot at our shop or restaurant?',
        a: 'Yes. Most food, interior and team photos are taken on location. Small products can also be sent to us for a studio shoot.',
      },
      {
        q: 'Do you photograph people?',
        a: 'Yes, with their permission. Staff, models and guests who appear in photos give their consent, and we follow the rules of each venue and public place.',
      },
      {
        q: 'Do you offer drone photos?',
        a: 'Aerial photos are arranged through licensed partners, only where the required drone permits are in place for that location.',
      },
      {
        q: 'Who owns the photos?',
        a: 'Once the project is paid, you can use the photos for your business. Any limits, for example on model photos used in paid ads, are agreed in writing before the shoot.',
      },
    ],
  },
  {
    slug: 'video-production',
    pillar: 'creative',
    workAnchor: 'marketing',
    posts: [],
    serviceType: 'Video production',
    nav: 'Video production',
    seoTitle: 'Video Production for Businesses in Ajman, Dubai & the UAE | DeepTek',
    description:
      'Reels and short videos, brand films, product and promo videos, corporate videos, interviews, event coverage and editing for businesses in the UAE, in English and Arabic.',
    label: 'Video production',
    heading: 'Video production for businesses in the UAE.',
    answer:
      'DeepTek produces video for businesses in the UAE: Reels and short social videos, brand and promo films, product videos, corporate and interview videos, and event coverage, plus editing of footage you already have. We handle the idea, script, filming, editing, captions and versions for each platform, in English and Arabic.',
    whatLabel: 'In plain words',
    whatHeading: 'Video that people watch to the end.',
    what: [
      'Short video is now the main way people discover businesses on Instagram, TikTok, Snapchat and YouTube. A clear video can explain a service in thirty seconds, show a dish or a product better than a photo, and make customers trust the people behind a business.',
      'We plan every video around one message and one platform: a hook in the first seconds, a clear story and an obvious next step. Many small businesses get the most from a monthly content day, filming several Reels at once, rather than one expensive film.',
      'Filming, editing and the finished files are handled by one accountable team, managed by DeepTek. People appear on camera only with their consent, music comes from licensed libraries, and drone shots are arranged only where the required permits are in place.',
    ],
    included: [
      { title: 'Reels and short videos', body: 'Vertical videos for Instagram, TikTok, Snapchat and YouTube Shorts, filmed in batches.' },
      { title: 'Brand and promo films', body: 'Short films that show what your business does and why to choose you.' },
      { title: 'Product and menu videos', body: 'Product demos, unboxing, dishes and drinks for ads, websites and delivery apps.' },
      { title: 'Corporate and interview videos', body: 'Founder messages, team introductions, testimonials from real customers who agree to take part.' },
      { title: 'Event coverage', body: 'Openings, launches and corporate events, with a short highlight video.' },
      { title: 'Editing and captions', body: 'Editing your own footage, motion titles, Arabic and English captions, and versions for each platform.' },
    ],
    forWho: [
      { title: 'Restaurants and cafes', body: 'Dish videos, behind-the-scenes and seasonal promotions.' },
      { title: 'Retail and e-commerce', body: 'Product videos and short ads for new collections.' },
      { title: 'Clinics, salons and gyms', body: 'Service explainers and introductions to your team.' },
      { title: 'Companies and real estate', body: 'Corporate films, project videos and event highlights.' },
    ],
    steps: [
      { title: 'Idea and script', body: 'We agree the message, the platform and a short script or shot list.' },
      { title: 'Quote and plan', body: 'A fixed price, the filming day plan and the delivery date.' },
      { title: 'Filming', body: 'At your location, a studio or outdoors, with permits arranged where needed.' },
      { title: 'Edit and deliver', body: 'Your review, the agreed rounds of changes and final files for each platform.' },
    ],
    areas: shootAreasEn('produces video'),
    faqs: [
      {
        q: 'How much does a business video cost in the UAE?',
        a: 'It depends on the length, the number of filming days, locations, people on camera and editing. After a short brief we quote a fixed price. Monthly content packages work well for regular Reels.',
      },
      {
        q: 'How long should a social media video be?',
        a: 'Most Reels and short ads work best when the message is clear in the first few seconds and the whole video is short. Longer brand or explainer films belong on your website and YouTube. We cut versions for each platform.',
      },
      {
        q: 'Do we need permits to film?',
        a: 'Some locations and all drone filming need permission or permits in the UAE. We check this during planning and arrange what is needed, or film where no permit is required.',
      },
      {
        q: 'Can you edit videos we filmed ourselves?',
        a: 'Yes. Send us your footage and we edit it, add captions, music and titles, and prepare versions for each platform.',
      },
      {
        q: 'Do you make videos in Arabic?',
        a: 'Yes. Scripts, voice-overs and captions can be in Arabic, English or both, with Arabic text checked by an Arabic speaker.',
      },
    ],
  },
  {
    slug: 'mobile-apps',
    pillar: 'it',
    workAnchor: 'websites',
    posts: [],
    serviceType: 'Mobile app development',
    nav: 'Mobile apps',
    seoTitle: 'Mobile App Development for Businesses in Dubai & the UAE | DeepTek',
    description:
      'iPhone and Android apps for small and growing businesses in the UAE and GCC: ordering, booking and loyalty apps, customer portals and internal team apps, in English and Arabic.',
    label: 'Mobile apps',
    heading: 'Mobile app development for businesses in the UAE.',
    answer:
      'DeepTek builds mobile apps for iPhone and Android for small and growing businesses in the UAE and the GCC: ordering, booking and loyalty apps, customer portals and internal apps for your team. Apps are bilingual with proper right-to-left Arabic, published under your own App Store and Google Play accounts, and supported after launch.',
    whatLabel: 'In plain words',
    whatHeading: 'An app only when an app is the right answer.',
    what: [
      'A mobile app makes sense when customers use your service again and again: ordering coffee every morning, booking a regular appointment or collecting loyalty points. For many first-time customers a fast mobile website does the job, so we start by checking which one you really need.',
      'When an app is right, we build one codebase for iPhone and Android, which keeps the cost and the updates manageable. We design for Arabic and English from the start, connect payments, bookings or your existing systems, and test on real phones.',
      'The app is published under your business’s own developer accounts, so you own it. After launch we handle updates for new phone versions, fixes and new features, on a support plan you choose.',
    ],
    included: [
      { title: 'App or website advice', body: 'An honest view on whether you need an app, a mobile website or a web app first.' },
      { title: 'iPhone and Android apps', body: 'One cross-platform app for both stores, with native features such as notifications and camera.' },
      { title: 'Ordering, booking and loyalty', body: 'Menus and ordering, appointments, points and rewards, connected to your systems.' },
      { title: 'Customer portals and team apps', body: 'Account areas for customers and simple internal apps for field teams and staff.' },
      { title: 'Arabic and English design', body: 'Right-to-left Arabic layouts designed properly, not mirrored copies.' },
      { title: 'Publishing and support', body: 'App Store and Google Play publishing, updates, fixes and monitoring after launch.' },
    ],
    forWho: [
      { title: 'Cafes and restaurants', body: 'Ordering, pickup and loyalty apps for regular customers.' },
      { title: 'Clinics, salons and gyms', body: 'Booking, memberships and reminders in one app.' },
      { title: 'Retail and services', body: 'Customer accounts, order history and offers.' },
      { title: 'Companies with field teams', body: 'Internal apps for job lists, checklists, photos and reports.' },
    ],
    steps: [
      { title: 'Discovery', body: 'We agree who will use the app, what it must do first and what can wait.' },
      { title: 'Design and prototype', body: 'Screens you can click through on your phone before development starts.' },
      { title: 'Build and test', body: 'Development in short stages you can try, tested on iPhone and Android.' },
      { title: 'Launch and support', body: 'Store publishing under your accounts, then updates on an agreed support plan.' },
    ],
    areas: areasEn('builds mobile apps'),
    faqs: [
      {
        q: 'How much does a mobile app cost in the UAE?',
        a: 'It depends on the features, the systems it connects to and the design. A focused first version is far cheaper than an app that tries to do everything. After discovery you get a fixed or capped price for an agreed scope.',
      },
      {
        q: 'Do I need an app or a website?',
        a: 'If customers use your service often and would keep an app on their phone, an app can help. If most customers find you once through search or social media, a fast mobile website is usually the better first step.',
      },
      {
        q: 'Who owns the app?',
        a: 'Your business. The app is published under your own Apple and Google developer accounts, and the source code is handed over as agreed in the contract.',
      },
      {
        q: 'Are there yearly costs after launch?',
        a: 'Apple charges a yearly developer membership and Google a one-time registration fee, paid by you directly. Hosting, any paid services the app uses and a support plan for updates are listed in the quote.',
      },
      {
        q: 'Can the app take payments?',
        a: 'Yes, through established payment providers that work in the UAE and GCC. App store rules decide which payment methods are allowed for each type of purchase, and we design the app around them.',
      },
    ],
  },
];

export const arPhase2b: ServicePage[] = [
  {
    ...enPhase2b[0],
    nav: 'التصوير الفوتوغرافي',
    seoTitle: 'تصوير المنتجات والطعام والتصوير التجاري في عجمان ودبي والإمارات | DeepTek',
    description:
      'تصوير المنتجات والطعام والمتاجر الإلكترونية والشركات والديكورات الداخلية والفعاليات للشركات في عجمان ودبي وأنحاء الإمارات، مع معالجة الصور وتسليمها جاهزة للويب والتواصل الاجتماعي والطباعة.',
    label: 'التصوير الفوتوغرافي',
    heading: 'التصوير التجاري للشركات في الإمارات.',
    answer:
      'ترتّب DeepTek التصوير التجاري للشركات في الإمارات: صور المنتجات والمتاجر الإلكترونية، وتصوير الطعام وقوائم الطعام، وصور الموظفين والصور الشخصية للشركات، وتصوير الديكورات الداخلية والعقارات، وتغطية الفعاليات. نخطط كل جلسة حسب مكان استخدام الصور، ثم نعالجها ونسلّمها جاهزة لموقعك وحساباتك وتطبيقات التوصيل والمطبوعات.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'صور تبيع نيابة عنك.',
    what: [
      'يحكم العملاء على المنتج أو الطبق أو النشاط التجاري من صوره قبل أن يقرأوا أي شيء. والصور الواضحة والمتناسقة تجعل الشركة الصغيرة تبدو جديرة بالثقة وتزيد فاعلية القوائم والإعلانات.',
      'نخطط كل جلسة معك أولاً: قائمة اللقطات والأسلوب والإكسسوارات ومكان استخدام كل صورة، من منشور مربع على إنستغرام إلى بانر في تطبيق توصيل. ثم نصوّر في موقعك أو في استوديو ونعالج كل صورة لتطابق هويتك.',
      'لا نصوّر الأشخاص إلا بإذنهم، ونلتزم بقواعد كل موقع. وعند الحاجة يمكن توسيع الصور الحقيقية بمشاهد بالذكاء الاصطناعي للمواسم والحملات، انطلاقاً دائماً من منتجك الحقيقي.',
    ],
    included: [
      { title: 'صور المنتجات والمتاجر الإلكترونية', body: 'صور بخلفية بيضاء ولقطات تفصيلية وصور منسقة للمتاجر الإلكترونية والمنصات.' },
      { title: 'تصوير الطعام وقوائم الطعام', body: 'الأطباق والمشروبات وصور القوائم لتطبيقات التوصيل والتواصل الاجتماعي.' },
      { title: 'صور الشركات والصور الشخصية', body: 'صور الفريق والمؤسسين والصور الشخصية لموقعك وLinkedIn.' },
      { title: 'الديكورات الداخلية والعقارات', body: 'المحلات والمطاعم والمكاتب والعقارات بإضاءة جيدة.' },
      { title: 'الفعاليات', body: 'الإطلاقات والافتتاحات وفعاليات الشركات، مع تسليم سريع لصور مختارة.' },
      { title: 'المعالجة والتسليم', body: 'تصحيح الألوان والتنقيح والمقاسات المناسبة للويب والتواصل وتطبيقات التوصيل والطباعة.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي', body: 'صور القوائم وتطبيقات التوصيل التي تشجع على الطلب.' },
      { title: 'المتاجر الإلكترونية والتجزئة', body: 'صور منتجات متناسقة لمتجرك أو لقوائمك على أمازون ونون.' },
      { title: 'العطور والأزياء والتجميل', body: 'صور منتجات وحملات منسقة للإطلاقات والمواسم.' },
      { title: 'الشركات والعقارات', body: 'صور الفريق والمكاتب والعقارات للمواقع وملفات التعريف.' },
    ],
    steps: [
      { title: 'الموجز وقائمة اللقطات', body: 'نتفق على ما سنصوّره والأسلوب ومكان استخدام كل صورة.' },
      { title: 'عرض السعر', body: 'سعر ثابت للجلسة وعدد الصور المعالجة وموعد التسليم.' },
      { title: 'التصوير', body: 'في موقعك أو في استوديو، مع التنسيق والإكسسوارات حسب الاتفاق.' },
      { title: 'المعالجة والتسليم', body: 'تختار من الجلسة، ونسلّم الصور المعالجة بكل المقاسات التي تحتاجها.' },
    ],
    areas: shootAreasAr('نرتّب التصوير الفوتوغرافي'),
    faqs: [
      {
        q: 'كم تكلفة تصوير المنتجات أو الطعام؟',
        a: 'تعتمد على عدد المنتجات أو الأطباق والتنسيق والموقع. وبعد موجز قصير تحصل على سعر ثابت للجلسة وعدد الصور المعالجة.',
      },
      {
        q: 'هل يمكنكم التصوير في محلنا أو مطعمنا؟',
        a: 'نعم. معظم صور الطعام والديكور والفريق تُلتقط في الموقع. ويمكن أيضاً إرسال المنتجات الصغيرة إلينا للتصوير في الاستوديو.',
      },
      {
        q: 'هل تصوّرون الأشخاص؟',
        a: 'نعم، بإذنهم. يوافق الموظفون والعارضون والضيوف الذين يظهرون في الصور على ذلك، ونلتزم بقواعد كل مكان وكل موقع عام.',
      },
      {
        q: 'هل تقدمون التصوير الجوي بالدرون؟',
        a: 'نرتّب التصوير الجوي عبر شركاء مرخّصين، وفقط حيث تتوفر تصاريح الطائرات بدون طيار المطلوبة لذلك الموقع.',
      },
      {
        q: 'لمن تعود ملكية الصور؟',
        a: 'بعد سداد قيمة المشروع يمكنك استخدام الصور لأعمالك. وأي قيود، مثل استخدام صور العارضين في الإعلانات المدفوعة، يُتفق عليها كتابياً قبل التصوير.',
      },
    ],
  },
  {
    ...enPhase2b[1],
    nav: 'إنتاج الفيديو',
    seoTitle: 'إنتاج الفيديو للشركات في عجمان ودبي والإمارات | DeepTek',
    description:
      'ريلز وفيديوهات قصيرة وأفلام للعلامة التجارية وفيديوهات ترويجية وللمنتجات وفيديوهات الشركات والمقابلات وتغطية الفعاليات والمونتاج للشركات في الإمارات، بالعربية والإنجليزية.',
    label: 'إنتاج الفيديو',
    heading: 'إنتاج الفيديو للشركات في الإمارات.',
    answer:
      'تنتج DeepTek الفيديو للشركات في الإمارات: ريلز وفيديوهات قصيرة للتواصل الاجتماعي، وأفلاماً للعلامة التجارية وترويجية، وفيديوهات للمنتجات، وفيديوهات للشركات والمقابلات، وتغطية للفعاليات، إضافة إلى مونتاج المقاطع الموجودة لديك. نتولى الفكرة والنص والتصوير والمونتاج والترجمة النصية والنسخ المناسبة لكل منصة، بالعربية والإنجليزية.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'فيديو يشاهده الناس حتى النهاية.',
    what: [
      'أصبح الفيديو القصير الطريقة الرئيسية التي يكتشف بها الناس الشركات على إنستغرام وتيك توك وسناب شات ويوتيوب. والفيديو الواضح يشرح خدمة في ثلاثين ثانية، ويعرض الطبق أو المنتج أفضل من الصورة، ويبني ثقة العملاء بالأشخاص خلف النشاط التجاري.',
      'نخطط كل فيديو حول رسالة واحدة ومنصة واحدة: بداية تجذب الانتباه في الثواني الأولى، وقصة واضحة، وخطوة تالية مفهومة. وتستفيد شركات صغيرة كثيرة أكثر من يوم تصوير شهري تُصوَّر فيه عدة ريلز معاً، بدلاً من فيلم واحد مكلف.',
      'يتولى التصوير والمونتاج والملفات النهائية فريق واحد مسؤول تديره DeepTek. ولا يظهر أي شخص أمام الكاميرا إلا بموافقته، والموسيقى من مكتبات مرخّصة، ولقطات الدرون فقط حيث تتوفر التصاريح المطلوبة.',
    ],
    included: [
      { title: 'ريلز وفيديوهات قصيرة', body: 'فيديوهات عمودية لإنستغرام وتيك توك وسناب شات ويوتيوب شورتس، تُصوَّر على دفعات.' },
      { title: 'أفلام العلامة التجارية والترويج', body: 'أفلام قصيرة تعرض ما تقدمه شركتك ولماذا يختارها العملاء.' },
      { title: 'فيديوهات المنتجات والقوائم', body: 'عروض المنتجات وفتح العبوات والأطباق والمشروبات للإعلانات والمواقع وتطبيقات التوصيل.' },
      { title: 'فيديوهات الشركات والمقابلات', body: 'رسائل المؤسسين وتعريف الفريق وآراء عملاء حقيقيين يوافقون على المشاركة.' },
      { title: 'تغطية الفعاليات', body: 'الافتتاحات والإطلاقات وفعاليات الشركات، مع فيديو قصير لأبرز اللحظات.' },
      { title: 'المونتاج والترجمة النصية', body: 'مونتاج مقاطعك، وعناوين متحركة، وترجمة نصية بالعربية والإنجليزية، ونسخ لكل منصة.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي', body: 'فيديوهات الأطباق وكواليس العمل والعروض الموسمية.' },
      { title: 'التجزئة والتجارة الإلكترونية', body: 'فيديوهات المنتجات وإعلانات قصيرة للمجموعات الجديدة.' },
      { title: 'العيادات والصالونات والنوادي الرياضية', body: 'فيديوهات تشرح الخدمات وتعرّف بفريقك.' },
      { title: 'الشركات والعقارات', body: 'أفلام الشركات وفيديوهات المشاريع وأبرز لحظات الفعاليات.' },
    ],
    steps: [
      { title: 'الفكرة والنص', body: 'نتفق على الرسالة والمنصة ونص قصير أو قائمة لقطات.' },
      { title: 'عرض السعر والخطة', body: 'سعر ثابت وخطة يوم التصوير وموعد التسليم.' },
      { title: 'التصوير', body: 'في موقعك أو في استوديو أو في الخارج، مع ترتيب التصاريح عند الحاجة.' },
      { title: 'المونتاج والتسليم', body: 'مراجعتك وجولات التعديل المتفق عليها والملفات النهائية لكل منصة.' },
    ],
    areas: shootAreasAr('ننتج الفيديو'),
    faqs: [
      {
        q: 'كم تكلفة فيديو الشركات في الإمارات؟',
        a: 'تعتمد على المدة وعدد أيام التصوير والمواقع والأشخاص أمام الكاميرا والمونتاج. وبعد موجز قصير نقدم سعراً ثابتاً. وتناسب الباقات الشهرية للمحتوى من يحتاج ريلز منتظمة.',
      },
      {
        q: 'كم يجب أن تكون مدة فيديو التواصل الاجتماعي؟',
        a: 'تنجح معظم الريلز والإعلانات القصيرة عندما تتضح الرسالة في الثواني الأولى ويكون الفيديو قصيراً. أما أفلام العلامة التجارية والفيديوهات التوضيحية الأطول فمكانها موقعك ويوتيوب. ونجهز نسخة لكل منصة.',
      },
      {
        q: 'هل نحتاج إلى تصاريح للتصوير؟',
        a: 'تحتاج بعض المواقع وكل تصوير بالدرون إلى إذن أو تصريح في الإمارات. ونتحقق من ذلك أثناء التخطيط ونرتّب المطلوب، أو نصوّر حيث لا يلزم تصريح.',
      },
      {
        q: 'هل يمكنكم مونتاج فيديوهات صورناها بأنفسنا؟',
        a: 'نعم. أرسل لنا المقاطع وسنقوم بمونتاجها وإضافة الترجمة النصية والموسيقى والعناوين وتجهيز نسخ لكل منصة.',
      },
      {
        q: 'هل تنتجون فيديوهات بالعربية؟',
        a: 'نعم. يمكن أن تكون النصوص والتعليق الصوتي والترجمة النصية بالعربية أو الإنجليزية أو بكلتيهما، مع مراجعة النص العربي من متحدث بالعربية.',
      },
    ],
  },
  {
    ...enPhase2b[2],
    nav: 'تطبيقات الجوال',
    seoTitle: 'تطوير تطبيقات الجوال للشركات في دبي والإمارات | DeepTek',
    description:
      'تطبيقات آيفون وأندرويد للشركات الصغيرة والنامية في الإمارات والخليج: تطبيقات الطلب والحجز والولاء، وبوابات العملاء، وتطبيقات داخلية للفرق، بالعربية والإنجليزية.',
    label: 'تطبيقات الجوال',
    heading: 'تطوير تطبيقات الجوال للشركات في الإمارات.',
    answer:
      'تبني DeepTek تطبيقات جوال لآيفون وأندرويد للشركات الصغيرة والنامية في الإمارات والخليج: تطبيقات الطلب والحجز والولاء، وبوابات العملاء، وتطبيقات داخلية لفريقك. التطبيقات ثنائية اللغة بتخطيط عربي صحيح من اليمين إلى اليسار، وتُنشر باسم حساباتك في App Store وGoogle Play، مع دعم بعد الإطلاق.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'تطبيق فقط عندما يكون التطبيق هو الحل الصحيح.',
    what: [
      'يكون تطبيق الجوال مناسباً عندما يستخدم العملاء خدمتك مرة بعد مرة: طلب القهوة كل صباح، أو حجز موعد منتظم، أو جمع نقاط الولاء. أما كثير من العملاء الجدد فيكفيهم موقع سريع على الجوال، لذلك نبدأ بالتحقق مما تحتاجه فعلاً.',
      'عندما يكون التطبيق هو الخيار الصحيح، نبني قاعدة برمجية واحدة لآيفون وأندرويد، فتبقى التكلفة والتحديثات تحت السيطرة. ونصمم للعربية والإنجليزية من البداية، ونربط الدفع أو الحجوزات أو أنظمتك الحالية، ونختبر على هواتف حقيقية.',
      'يُنشر التطبيق باسم حسابات المطوّر الخاصة بشركتك، فيبقى ملكاً لك. وبعد الإطلاق نتولى التحديثات لإصدارات الهواتف الجديدة والإصلاحات والميزات الجديدة ضمن خطة دعم تختارها.',
    ],
    included: [
      { title: 'نصيحة بين التطبيق والموقع', body: 'رأي صريح إن كنت تحتاج تطبيقاً أو موقعاً للجوال أو تطبيق ويب أولاً.' },
      { title: 'تطبيقات آيفون وأندرويد', body: 'تطبيق واحد متعدد المنصات للمتجرين، مع ميزات الهاتف مثل الإشعارات والكاميرا.' },
      { title: 'الطلب والحجز والولاء', body: 'القوائم والطلبات والمواعيد والنقاط والمكافآت، مرتبطة بأنظمتك.' },
      { title: 'بوابات العملاء وتطبيقات الفرق', body: 'حسابات للعملاء وتطبيقات داخلية بسيطة للفرق الميدانية والموظفين.' },
      { title: 'تصميم بالعربية والإنجليزية', body: 'تخطيطات عربية من اليمين إلى اليسار مصممة بشكل صحيح، وليست نسخاً معكوسة.' },
      { title: 'النشر والدعم', body: 'النشر في App Store وGoogle Play، والتحديثات والإصلاحات والمتابعة بعد الإطلاق.' },
    ],
    forWho: [
      { title: 'المقاهي والمطاعم', body: 'تطبيقات الطلب والاستلام والولاء للعملاء الدائمين.' },
      { title: 'العيادات والصالونات والنوادي الرياضية', body: 'الحجوزات والعضويات والتذكيرات في تطبيق واحد.' },
      { title: 'التجزئة والخدمات', body: 'حسابات العملاء وسجل الطلبات والعروض.' },
      { title: 'الشركات ذات الفرق الميدانية', body: 'تطبيقات داخلية لقوائم المهام والقوائم المرجعية والصور والتقارير.' },
    ],
    steps: [
      { title: 'الاستكشاف', body: 'نتفق على من سيستخدم التطبيق، وما يجب أن يفعله أولاً، وما يمكن تأجيله.' },
      { title: 'التصميم والنموذج', body: 'شاشات يمكنك تجربتها على هاتفك قبل بدء التطوير.' },
      { title: 'البناء والاختبار', body: 'تطوير على مراحل قصيرة يمكنك تجربتها، مع الاختبار على آيفون وأندرويد.' },
      { title: 'الإطلاق والدعم', body: 'النشر في المتاجر باسم حساباتك، ثم التحديثات ضمن خطة دعم متفق عليها.' },
    ],
    areas: areasAr('نبني تطبيقات الجوال'),
    faqs: [
      {
        q: 'كم تكلفة تطبيق الجوال في الإمارات؟',
        a: 'تعتمد على الميزات والأنظمة المرتبطة والتصميم. والإصدار الأول المركّز أرخص بكثير من تطبيق يحاول فعل كل شيء. وبعد مرحلة الاستكشاف تحصل على سعر ثابت أو بحد أقصى لنطاق متفق عليه.',
      },
      {
        q: 'هل أحتاج تطبيقاً أم موقعاً؟',
        a: 'إذا كان العملاء يستخدمون خدمتك كثيراً وسيحتفظون بالتطبيق على هواتفهم، فقد يفيدك التطبيق. أما إذا كان معظم العملاء يجدونك مرة واحدة عبر البحث أو التواصل الاجتماعي، فالموقع السريع على الجوال هو عادة الخطوة الأولى الأفضل.',
      },
      {
        q: 'لمن تعود ملكية التطبيق؟',
        a: 'لشركتك. يُنشر التطبيق باسم حسابات المطوّر الخاصة بك لدى Apple وGoogle، وتُسلَّم الشيفرة المصدرية حسب الاتفاق في العقد.',
      },
      {
        q: 'هل هناك تكاليف سنوية بعد الإطلاق؟',
        a: 'تفرض Apple اشتراكاً سنوياً للمطورين وتفرض Google رسوم تسجيل لمرة واحدة، وتدفعها أنت مباشرة. أما الاستضافة وأي خدمات مدفوعة يستخدمها التطبيق وخطة الدعم للتحديثات فتُذكر في عرض السعر.',
      },
      {
        q: 'هل يمكن للتطبيق استقبال المدفوعات؟',
        a: 'نعم، عبر مزودي دفع معروفين يعملون في الإمارات والخليج. وتحدد قواعد متاجر التطبيقات طرق الدفع المسموحة لكل نوع من المشتريات، ونصمم التطبيق وفقها.',
      },
    ],
  },
];
