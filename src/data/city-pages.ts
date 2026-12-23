// Local pages for the three emirates DeepTek serves most: /ajman/, /dubai/
// and /sharjah/ (and /ar/...). Owner asked for them on 2026-12-23. Not in the
// top menu; linked from the footer and the Contact page.
// Rules: Ajman is the only office. Dubai and Sharjah are honest service-area
// pages that say so plainly. Each city has its own content (no copies with the
// name swapped), no fake addresses, no client names, no results.
import type { Lang } from '../i18n';

export type CitySlug = 'ajman' | 'dubai' | 'sharjah';
export const citySlugs: CitySlug[] = ['ajman', 'dubai', 'sharjah'];

type Item = { title: string; body: string };
export type CityPage = {
  slug: CitySlug;
  city: string;
  seoTitle: string;
  description: string;
  label: string;
  heading: string;
  lead: string;
  meetHeading: string;
  meet: [string, string][];
  asksLabel: string;
  asksHeading: string;
  asks: Item[];
  notesLabel: string;
  notesHeading: string;
  notes: string[];
  faqs: { q: string; a: string }[];
  cta: string;
};

const en: CityPage[] = [
  {
    slug: 'ajman',
    city: 'Ajman',
    seoTitle: 'Digital Marketing & AI Automation in Ajman | DeepTek',
    description:
      'DeepTek is based in Ajman at Amber Gem Tower: digital marketing, AI automation, creative media and IT for Ajman businesses. Visit us or meet online.',
    label: 'Ajman',
    heading: 'Your technology and marketing team in Ajman.',
    lead: 'DeepTek’s office is in Ajman, at Amber Gem Tower on Sheikh Khalifa Street. Ajman businesses can visit us, have us come to them, or work with us online, in English or Arabic.',
    meetHeading: 'Our office in Ajman',
    meet: [
      ['Office', 'Office 445, 26th Floor, Amber Gem Tower, Sheikh Khalifa Street, Ajman'],
      ['Meetings', 'At our office, or at your business anywhere in Ajman, by appointment'],
      ['Day to day', 'WhatsApp, phone, email and video calls'],
    ],
    asksLabel: 'What Ajman businesses ask us for',
    asksHeading: 'Local work we do every week.',
    asks: [
      {
        title: 'Showing up on Google Maps',
        body: 'Most local customers search “near me”. We set up and look after your Google Business Profile, photos, reviews and posts so you appear in nearby searches in Ajman.',
      },
      {
        title: 'Setting up a new company properly',
        body: 'Many companies start in Ajman Free Zone or Ajman Media City Free Zone. We set up the domain, business email, website and social accounts in the company’s name from day one.',
      },
      {
        title: 'Restaurants, cafes and salons',
        body: 'QR menus, online ordering, WhatsApp booking and Instagram content for cafes, restaurants and salons, from the Corniche to Al Nuaimiya and Al Rashidiya.',
      },
      {
        title: 'Trading and contracting companies',
        body: 'Simple bilingual websites, quote request forms, invoice automation and dependable office IT for trading, fit-out and maintenance companies.',
      },
    ],
    notesLabel: 'Why a local team helps',
    notesHeading: 'Close by when you need us.',
    notes: [
      'Our only office is in Ajman, so meetings and IT visits in Ajman are quick to arrange.',
      'Photo and video shoots for Ajman businesses are done on location.',
      'Ads and SEO can target Ajman alone, or Ajman plus Sharjah and the northern emirates, depending on where your customers come from.',
      'Content is written in Arabic and English for UAE customers.',
    ],
    faqs: [
      {
        q: 'Where is DeepTek’s office in Ajman?',
        a: 'Office 445, 26th Floor, Amber Gem Tower, Sheikh Khalifa Street, Ajman. Visits are by appointment, Monday to Saturday, 9 AM to 7 PM.',
      },
      {
        q: 'Can you come to our business in Ajman?',
        a: 'Yes. For first meetings, IT setup and photo or video shoots, we can come to you anywhere in Ajman.',
      },
      {
        q: 'Do you work with Ajman Free Zone companies?',
        a: 'Yes. We work with companies licensed in Ajman Free Zone, Ajman Media City Free Zone and on the mainland. The services are the same.',
      },
      {
        q: 'Can my ads target only Ajman?',
        a: 'Yes. Google Ads and Meta Ads can be limited to Ajman or to an area around your shop, so you pay only to reach people who can actually visit you.',
      },
    ],
    cta: 'Visit us in Ajman, or let’s talk online.',
  },
  {
    slug: 'dubai',
    city: 'Dubai',
    seoTitle: 'Digital Marketing & AI Automation for Dubai | DeepTek',
    description:
      'DeepTek serves Dubai businesses from its Ajman office: digital marketing, AI automation, creative media and IT, with meetings in Dubai or online.',
    label: 'Dubai',
    heading: 'Serving Dubai businesses from Ajman.',
    lead: 'DeepTek does not have an office in Dubai. Our office is in Ajman, usually 30 to 60 minutes from Dubai by road, depending on traffic. We meet Dubai clients at their premises or online, and most of the work is done remotely.',
    meetHeading: 'How we work with Dubai',
    meet: [
      ['Office', 'Ajman only. DeepTek has no office in Dubai'],
      ['Travel time', 'Usually 30 to 60 minutes by road, depending on traffic'],
      ['Meetings', 'At your premises in Dubai by appointment, or online'],
      ['Day to day', 'WhatsApp, phone, email and video calls'],
    ],
    asksLabel: 'What Dubai businesses ask us for',
    asksHeading: 'Help for a fast, crowded market.',
    asks: [
      {
        title: 'Standing out in busy search results',
        body: 'Search results and ads in Dubai are very competitive. We focus SEO and Google Ads on the areas and services you actually sell, instead of broad keywords that cost a lot and rarely convert.',
      },
      {
        title: 'Content for many audiences',
        body: 'Dubai customers come from everywhere. We plan social content and ads in English and Arabic and keep your brand consistent in both.',
      },
      {
        title: 'Answering enquiries at any hour',
        body: 'Customers message late at night and at weekends. WhatsApp and website assistants answer common questions, take bookings and pass serious leads to your team.',
      },
      {
        title: 'Online ordering and delivery',
        body: 'Websites with online ordering and payments, and menus that match your delivery app listings, for restaurants, cafes and retail shops.',
      },
    ],
    notesLabel: 'Working together',
    notesHeading: 'Remote by default, on site when it matters.',
    notes: [
      'First meetings can be at your premises in Dubai; follow-ups are usually online.',
      'Photo and video shoots are done on location in Dubai and booked in advance.',
      'Ads can target only the parts of Dubai you serve, for example a few kilometres around your shop.',
      'You get the same written quote, monthly report and support as every client.',
    ],
    faqs: [
      {
        q: 'Does DeepTek have an office in Dubai?',
        a: 'No. DeepTek’s only office is in Ajman, at Amber Gem Tower. We serve Dubai businesses through meetings at their premises, video calls and remote work.',
      },
      {
        q: 'Can you meet us in Dubai?',
        a: 'Yes. We can come to your office or shop in Dubai for a first meeting, an IT visit or a shoot, by appointment.',
      },
      {
        q: 'Is it a problem that you are not based in Dubai?',
        a: 'For most work, no. Websites, ads, SEO, social media and automation are delivered online. For on-site work such as IT setup or shoots, we plan visits ahead.',
      },
      {
        q: 'Can my Google Business Profile show Dubai?',
        a: 'Your profile should show your own real address. If you visit customers at their location, Google lets you add Dubai as a service area. We set this up in line with Google’s rules.',
      },
    ],
    cta: 'Let’s talk about your Dubai business.',
  },
  {
    slug: 'sharjah',
    city: 'Sharjah',
    seoTitle: 'Digital Marketing & AI Automation for Sharjah | DeepTek',
    description:
      'DeepTek serves Sharjah businesses from its nearby Ajman office: digital marketing, AI automation, creative media and IT, in Arabic and English.',
    label: 'Sharjah',
    heading: 'Next door to Sharjah, from our Ajman office.',
    lead: 'DeepTek’s office is in Ajman, right next to Sharjah: usually 15 to 30 minutes by road, depending on where you are and the traffic. We meet Sharjah clients at their premises, at our office or online.',
    meetHeading: 'How we work with Sharjah',
    meet: [
      ['Office', 'Ajman only. DeepTek has no office in Sharjah'],
      ['Travel time', 'Usually 15 to 30 minutes by road'],
      ['Meetings', 'At your premises in Sharjah, at our Ajman office, or online'],
      ['Day to day', 'WhatsApp, phone, email and video calls'],
    ],
    asksLabel: 'What Sharjah businesses ask us for',
    asksHeading: 'Work that fits how Sharjah does business.',
    asks: [
      {
        title: 'Arabic-first content',
        body: 'Many Sharjah customers prefer Arabic. Where it fits, we write in Arabic first instead of translating later, and build layouts that read properly right to left.',
      },
      {
        title: 'Family-friendly brand and content',
        body: 'Sharjah audiences expect modest, family-friendly visuals. We plan photos, Reels and ads with that in mind from the start.',
      },
      {
        title: 'Free zone and industrial companies',
        body: 'For companies in free zones such as SAIF Zone and in the industrial areas: clear bilingual websites, quote request forms, and dependable office IT and email.',
      },
      {
        title: 'Education, clinics and family services',
        body: 'Booking and enrolment forms, WhatsApp reminders and Google reviews for training centres, nurseries, clinics and other family services.',
      },
    ],
    notesLabel: 'Working together',
    notesHeading: 'Close enough to drop by.',
    notes: [
      'Our Ajman office is close to Sharjah, so site visits and shoots are easy to arrange.',
      'Sharjah clients are welcome to meet us at our office in Ajman.',
      'Ads can cover Sharjah alone, or Sharjah and Ajman together, since many customers move between the two every day.',
      'You get the same written quote, monthly report and support as every client.',
    ],
    faqs: [
      {
        q: 'Does DeepTek have an office in Sharjah?',
        a: 'No. DeepTek’s only office is in Ajman, close to Sharjah. We serve Sharjah businesses in person and online.',
      },
      {
        q: 'How far is your office from Sharjah?',
        a: 'Usually 15 to 30 minutes by road, depending on where you are in Sharjah and the traffic.',
      },
      {
        q: 'Can you write our content in Arabic?',
        a: 'Yes. We write and design in Arabic and English, including right-to-left websites and Arabic social media content.',
      },
      {
        q: 'Can you run ads for both Sharjah and Ajman?',
        a: 'Yes. Businesses near the border often get customers from both, so we can target them together and report results for each.',
      },
    ],
    cta: 'We’re just next door to Sharjah.',
  },
];

const ar: CityPage[] = [
  {
    slug: 'ajman',
    city: 'عجمان',
    seoTitle: 'تسويق رقمي وأتمتة بالذكاء الاصطناعي في عجمان | DeepTek',
    description:
      'مقر DeepTek في عجمان ببرج أمبر جيم: تسويق رقمي وأتمتة بالذكاء الاصطناعي وإعلام إبداعي وتقنية معلومات لشركات عجمان. زورونا أو تواصلوا معنا عن بُعد.',
    label: 'عجمان',
    heading: 'فريقك للتقنية والتسويق في عجمان.',
    lead: 'مكتب DeepTek في عجمان، في برج أمبر جيم بشارع الشيخ خليفة. يمكن لشركات عجمان زيارتنا، أو أن نأتي إليها، أو العمل معنا عن بُعد، بالعربية أو الإنجليزية.',
    meetHeading: 'مكتبنا في عجمان',
    meet: [
      ['المكتب', 'مكتب 445، الطابق 26، برج أمبر جيم، شارع الشيخ خليفة، عجمان'],
      ['الاجتماعات', 'في مكتبنا أو في مقر عملك في أي مكان في عجمان، بموعد مسبق'],
      ['التواصل اليومي', 'واتساب والهاتف والبريد الإلكتروني ومكالمات الفيديو'],
    ],
    asksLabel: 'ما تطلبه منا شركات عجمان',
    asksHeading: 'أعمال محلية ننجزها كل أسبوع.',
    asks: [
      {
        title: 'الظهور على خرائط Google',
        body: 'معظم العملاء المحليين يبحثون عن «بالقرب مني». نجهّز ملفك التجاري على Google ونديره بالصور والتقييمات والمنشورات لتظهر في عمليات البحث القريبة في عجمان.',
      },
      {
        title: 'تأسيس شركة جديدة بالشكل الصحيح',
        body: 'تبدأ شركات كثيرة في المنطقة الحرة بعجمان أو المنطقة الحرة لمدينة عجمان للإعلام. نجهّز النطاق والبريد الإلكتروني للعمل والموقع وحسابات التواصل باسم الشركة من اليوم الأول.',
      },
      {
        title: 'المطاعم والمقاهي والصالونات',
        body: 'قوائم QR وطلب عبر الإنترنت وحجز عبر واتساب ومحتوى Instagram للمقاهي والمطاعم والصالونات، من الكورنيش إلى النعيمية والراشدية.',
      },
      {
        title: 'شركات التجارة والمقاولات',
        body: 'مواقع بسيطة بلغتين ونماذج طلب عروض أسعار وأتمتة للفواتير وتقنية مكتبية يُعتمد عليها لشركات التجارة والتجهيزات الداخلية والصيانة.',
      },
    ],
    notesLabel: 'لماذا يفيدك فريق محلي',
    notesHeading: 'قريبون منك عندما تحتاجنا.',
    notes: [
      'مكتبنا الوحيد في عجمان، لذلك يسهل ترتيب الاجتماعات والزيارات التقنية في عجمان بسرعة.',
      'جلسات التصوير الفوتوغرافي والفيديو لشركات عجمان تتم في موقعها.',
      'يمكن أن تستهدف الإعلانات وتحسين البحث عجمان وحدها، أو عجمان مع الشارقة والإمارات الشمالية، حسب مصدر عملائك.',
      'المحتوى مكتوب بالعربية والإنجليزية لعملاء الإمارات.',
    ],
    faqs: [
      {
        q: 'أين مكتب DeepTek في عجمان؟',
        a: 'مكتب 445، الطابق 26، برج أمبر جيم، شارع الشيخ خليفة، عجمان. الزيارات بموعد مسبق، من الاثنين إلى السبت، من 9 صباحًا حتى 7 مساءً.',
      },
      {
        q: 'هل يمكنكم القدوم إلى مقر عملنا في عجمان؟',
        a: 'نعم. للاجتماعات الأولى وتجهيز تقنية المعلومات وجلسات التصوير، يمكننا القدوم إليك في أي مكان في عجمان.',
      },
      {
        q: 'هل تعملون مع شركات المنطقة الحرة في عجمان؟',
        a: 'نعم. نعمل مع الشركات المرخصة في المنطقة الحرة بعجمان والمنطقة الحرة لمدينة عجمان للإعلام وفي البر الرئيسي. الخدمات نفسها للجميع.',
      },
      {
        q: 'هل يمكن أن تستهدف إعلاناتي عجمان فقط؟',
        a: 'نعم. يمكن حصر إعلانات Google وMeta في عجمان أو في منطقة حول متجرك، فتدفع فقط للوصول إلى من يستطيع زيارتك فعلاً.',
      },
    ],
    cta: 'زورونا في عجمان، أو لنتحدث عن بُعد.',
  },
  {
    slug: 'dubai',
    city: 'دبي',
    seoTitle: 'تسويق رقمي وأتمتة بالذكاء الاصطناعي لشركات دبي | DeepTek',
    description:
      'تخدم DeepTek شركات دبي من مكتبها في عجمان: تسويق رقمي وأتمتة بالذكاء الاصطناعي وإعلام إبداعي وتقنية معلومات، مع اجتماعات في دبي أو عن بُعد.',
    label: 'دبي',
    heading: 'نخدم شركات دبي من عجمان.',
    lead: 'ليس لدى DeepTek مكتب في دبي. مكتبنا في عجمان، على بُعد 30 إلى 60 دقيقة عادةً من دبي بالسيارة حسب حركة المرور. نلتقي عملاء دبي في مقراتهم أو عن بُعد، ومعظم العمل يُنجز عن بُعد.',
    meetHeading: 'كيف نعمل مع دبي',
    meet: [
      ['المكتب', 'في عجمان فقط. ليس لدى DeepTek مكتب في دبي'],
      ['مدة الوصول', 'من 30 إلى 60 دقيقة عادةً بالسيارة حسب حركة المرور'],
      ['الاجتماعات', 'في مقرك في دبي بموعد مسبق، أو عن بُعد'],
      ['التواصل اليومي', 'واتساب والهاتف والبريد الإلكتروني ومكالمات الفيديو'],
    ],
    asksLabel: 'ما تطلبه منا شركات دبي',
    asksHeading: 'مساعدة لسوق سريع ومزدحم.',
    asks: [
      {
        title: 'التميّز في نتائج بحث مزدحمة',
        body: 'المنافسة في نتائج البحث والإعلانات في دبي عالية جداً. نركّز تحسين البحث وإعلانات Google على المناطق والخدمات التي تبيعها فعلاً، بدلاً من كلمات عامة مكلفة قليلة النتائج.',
      },
      {
        title: 'محتوى لجماهير متنوعة',
        body: 'عملاء دبي من كل مكان. نخطط محتوى التواصل والإعلانات بالعربية والإنجليزية ونحافظ على هوية علامتك نفسها في اللغتين.',
      },
      {
        title: 'الرد على الاستفسارات في أي وقت',
        body: 'يراسل العملاء ليلاً وفي العطلات. مساعدو واتساب والموقع يجيبون عن الأسئلة الشائعة ويأخذون الحجوزات ويحوّلون العملاء الجادين إلى فريقك.',
      },
      {
        title: 'الطلب عبر الإنترنت والتوصيل',
        body: 'مواقع بطلب ودفع إلكتروني، وقوائم تطابق قوائمك على تطبيقات التوصيل، للمطاعم والمقاهي ومتاجر التجزئة.',
      },
    ],
    notesLabel: 'كيف نعمل معاً',
    notesHeading: 'عن بُعد في الأصل، وفي الموقع عند الحاجة.',
    notes: [
      'يمكن أن يكون الاجتماع الأول في مقرك في دبي، والمتابعات عادةً عن بُعد.',
      'جلسات التصوير الفوتوغرافي والفيديو تتم في موقعك في دبي ويُحجز موعدها مسبقاً.',
      'يمكن أن تستهدف الإعلانات أجزاء دبي التي تخدمها فقط، مثل بضعة كيلومترات حول متجرك.',
      'تحصل على عرض السعر المكتوب والتقرير الشهري والدعم نفسه الذي يحصل عليه كل عميل.',
    ],
    faqs: [
      {
        q: 'هل لدى DeepTek مكتب في دبي؟',
        a: 'لا. المكتب الوحيد لـ DeepTek في عجمان، في برج أمبر جيم. نخدم شركات دبي عبر اجتماعات في مقراتها ومكالمات فيديو وعمل عن بُعد.',
      },
      {
        q: 'هل يمكنكم مقابلتنا في دبي؟',
        a: 'نعم. يمكننا القدوم إلى مكتبك أو متجرك في دبي لاجتماع أول أو زيارة تقنية أو جلسة تصوير، بموعد مسبق.',
      },
      {
        q: 'هل يمثل عدم وجودكم في دبي مشكلة؟',
        a: 'في معظم الأعمال لا. المواقع والإعلانات وتحسين البحث ووسائل التواصل والأتمتة تُنجز عن بُعد. وللأعمال الميدانية مثل تجهيز التقنية أو التصوير نخطط الزيارات مسبقاً.',
      },
      {
        q: 'هل يمكن أن يظهر ملفي التجاري على Google في دبي؟',
        a: 'يجب أن يعرض ملفك عنوانك الحقيقي. وإذا كنت تزور العملاء في مواقعهم، تسمح Google بإضافة دبي كمنطقة خدمة. نجهّز ذلك وفق قواعد Google.',
      },
    ],
    cta: 'لنتحدث عن نشاطك في دبي.',
  },
  {
    slug: 'sharjah',
    city: 'الشارقة',
    seoTitle: 'تسويق رقمي وأتمتة بالذكاء الاصطناعي لشركات الشارقة | DeepTek',
    description:
      'تخدم DeepTek شركات الشارقة من مكتبها القريب في عجمان: تسويق رقمي وأتمتة بالذكاء الاصطناعي وإعلام إبداعي وتقنية معلومات، بالعربية والإنجليزية.',
    label: 'الشارقة',
    heading: 'جيران الشارقة، من مكتبنا في عجمان.',
    lead: 'مكتب DeepTek في عجمان بجوار الشارقة مباشرة: من 15 إلى 30 دقيقة عادةً بالسيارة حسب موقعك وحركة المرور. نلتقي عملاء الشارقة في مقراتهم أو في مكتبنا أو عن بُعد.',
    meetHeading: 'كيف نعمل مع الشارقة',
    meet: [
      ['المكتب', 'في عجمان فقط. ليس لدى DeepTek مكتب في الشارقة'],
      ['مدة الوصول', 'من 15 إلى 30 دقيقة عادةً بالسيارة'],
      ['الاجتماعات', 'في مقرك في الشارقة، أو في مكتبنا في عجمان، أو عن بُعد'],
      ['التواصل اليومي', 'واتساب والهاتف والبريد الإلكتروني ومكالمات الفيديو'],
    ],
    asksLabel: 'ما تطلبه منا شركات الشارقة',
    asksHeading: 'عمل يناسب طريقة العمل في الشارقة.',
    asks: [
      {
        title: 'محتوى بالعربية أولاً',
        body: 'كثير من عملاء الشارقة يفضّلون العربية. حين يناسب ذلك نكتب بالعربية أولاً بدلاً من الترجمة لاحقاً، ونصمم صفحات تُقرأ بشكل صحيح من اليمين إلى اليسار.',
      },
      {
        title: 'هوية ومحتوى مناسبان للعائلة',
        body: 'يتوقع جمهور الشارقة صوراً محتشمة ومناسبة للعائلة. نخطط الصور والريلز والإعلانات على هذا الأساس من البداية.',
      },
      {
        title: 'شركات المناطق الحرة والصناعية',
        body: 'للشركات في المناطق الحرة مثل المنطقة الحرة لمطار الشارقة (SAIF Zone) وفي المناطق الصناعية: مواقع واضحة بلغتين ونماذج طلب عروض أسعار وتقنية مكتبية وبريد يُعتمد عليهما.',
      },
      {
        title: 'التعليم والعيادات والخدمات العائلية',
        body: 'نماذج حجز وتسجيل وتذكيرات واتساب وتقييمات Google لمراكز التدريب والحضانات والعيادات وغيرها من الخدمات العائلية.',
      },
    ],
    notesLabel: 'كيف نعمل معاً',
    notesHeading: 'قريبون بما يكفي للزيارة.',
    notes: [
      'مكتبنا في عجمان قريب من الشارقة، لذلك يسهل ترتيب الزيارات وجلسات التصوير.',
      'نرحّب بعملاء الشارقة في مكتبنا في عجمان.',
      'يمكن أن تغطي الإعلانات الشارقة وحدها أو الشارقة وعجمان معاً، لأن كثيراً من العملاء يتنقلون بينهما يومياً.',
      'تحصل على عرض السعر المكتوب والتقرير الشهري والدعم نفسه الذي يحصل عليه كل عميل.',
    ],
    faqs: [
      {
        q: 'هل لدى DeepTek مكتب في الشارقة؟',
        a: 'لا. المكتب الوحيد لـ DeepTek في عجمان، بالقرب من الشارقة. نخدم شركات الشارقة حضورياً وعن بُعد.',
      },
      {
        q: 'كم يبعد مكتبكم عن الشارقة؟',
        a: 'من 15 إلى 30 دقيقة عادةً بالسيارة، حسب موقعك في الشارقة وحركة المرور.',
      },
      {
        q: 'هل يمكنكم كتابة محتوانا بالعربية؟',
        a: 'نعم. نكتب ونصمم بالعربية والإنجليزية، بما في ذلك المواقع من اليمين إلى اليسار ومحتوى التواصل بالعربية.',
      },
      {
        q: 'هل يمكنكم إدارة إعلانات للشارقة وعجمان معاً؟',
        a: 'نعم. الشركات القريبة من الحدود يأتيها عملاء من المدينتين، لذلك يمكننا استهدافهما معاً مع تقرير لنتائج كل منهما.',
      },
    ],
    cta: 'نحن جيرانك في الشارقة.',
  },
];

export const cityPages = (lang: Lang) => (lang === 'ar' ? ar : en);
export const cityPage = (lang: Lang, slug: CitySlug) => cityPages(lang).find((c) => c.slug === slug)!;
