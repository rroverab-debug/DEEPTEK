// Phase 2 service pages, part A (December 2026): AI agents and chatbots,
// WhatsApp automation, and AI video and AI product visuals.
// Same rules as service-pages.ts: answer first, no invented numbers, prices,
// clients or reviews; one accountable team managed by DeepTek, no staff counts.
// Platform rules quoted here were checked in December 2026 (Meta WhatsApp
// Business Platform pricing page; UAE National Media Authority statement of
// 30 September 2026 on AI images of national symbols and public figures).
// The Arabic copy needs a native speaker's review before launch.
import type { ServicePage } from './service-pages';

export const enPhase2a: ServicePage[] = [
  {
    slug: 'ai-agents',
    pillar: 'ai',
    workAnchor: 'ai-it',
    posts: ['ai-automation-small-business-where-to-start'],
    serviceType: 'AI agents and chatbots',
    nav: 'AI agents and chatbots',
    seoTitle: 'AI Agents & Chatbots in Dubai & the UAE | DeepTek',
    description:
      'AI chatbots, receptionists and agents for websites, WhatsApp and internal teams in the UAE and GCC, trained on your own information, in English and Arabic.',
    label: 'AI agents and chatbots',
    heading: 'AI agents and chatbots for businesses in the UAE.',
    answer:
      'DeepTek builds AI chatbots and AI agents for small and growing businesses in the UAE and the GCC: website and WhatsApp assistants that answer customers, AI receptionists that take bookings, and internal assistants that find answers in your own documents. Each one is trained on your information, works in English and Arabic, and hands over to a person when it should.',
    whatLabel: 'In plain words',
    whatHeading: 'What an AI agent can do for a small business.',
    what: [
      'A chatbot answers questions. An AI agent goes a step further: it can check a calendar, create a booking, look up an order or update a record, following the rules you set.',
      'We start from the questions your team answers every day and the systems you already use. The assistant only answers from information you approve, such as your services, prices, opening hours and policies, and it says so when it does not know.',
      'Important or unusual requests go to a person, with the conversation attached. You can read every conversation, and we review the answers with you before and after launch.',
    ],
    included: [
      { title: 'Website chat assistant', body: 'Answers common questions, suggests the right service and collects enquiries around the clock.' },
      { title: 'AI receptionist', body: 'Takes and changes bookings, sends reminders and answers routine questions by chat or WhatsApp.' },
      { title: 'Internal knowledge assistant', body: 'Helps your team find answers in your policies, price lists and documents.' },
      { title: 'Connections to your tools', body: 'Calendars, CRMs, Google Sheets, booking and order systems, through their official connections.' },
      { title: 'Arabic and English', body: 'Replies in the customer’s language, with Arabic answers checked for tone and accuracy.' },
      { title: 'Monitoring and improvement', body: 'Monthly review of conversations, wrong answers fixed and new questions added.' },
    ],
    forWho: [
      { title: 'Clinics and salons', body: 'Bookings, reminders and answers about services, prices and opening hours.' },
      { title: 'Restaurants and cafes', body: 'Menu questions, table bookings and order status.' },
      { title: 'Real estate and services', body: 'Lead questions answered fast, with qualified enquiries passed to your team.' },
      { title: 'Growing teams', body: 'An internal assistant that answers HR and process questions from your own documents.' },
    ],
    steps: [
      { title: 'Free discovery call', body: 'We list the questions and tasks that take your team’s time and agree what the assistant should and should not do.' },
      { title: 'Scope and price', body: 'You get a written scope, a fixed set-up price and the monthly running costs.' },
      { title: 'Build and test', body: 'We build it on your information and test it with real questions, in both languages, before anyone outside sees it.' },
      { title: 'Launch and review', body: 'It goes live with a clear hand-over to people, and we review conversations with you each month.' },
    ],
    areas: 'We build assistants from our office in Ajman, and the whole project runs online: you send your documents and common questions, and we test the assistant with you on a shared screen. That is how we work with businesses across the UAE and in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman, in Arabic, English or both.',
    faqs: [
      {
        q: 'What is the difference between a chatbot and an AI agent?',
        a: 'A chatbot answers questions. An AI agent can also take actions, such as booking an appointment or checking an order, within the limits you set. Many businesses start with answers and add actions later.',
      },
      {
        q: 'Will the AI make things up?',
        a: 'Any AI can be wrong, so we limit the assistant to information you approve, tell it to say when it does not know, hand difficult questions to a person and review conversations regularly. It should not give medical, legal or financial advice.',
      },
      {
        q: 'Does it work in Arabic?',
        a: 'Yes. It can reply in Arabic or English, matching the customer, and we check Arabic answers for tone and accuracy during testing.',
      },
      {
        q: 'What does it cost to run?',
        a: 'There is a one-time set-up price and monthly running costs, which depend on the AI model, the number of conversations and any platforms it uses, such as WhatsApp. You see both in the quote before anything is built.',
      },
      {
        q: 'What happens to customer data?',
        a: 'We use business plans of established AI providers, collect only what the task needs and set it up in line with the UAE Personal Data Protection Law. You own your data and conversation history.',
      },
    ],
  },
  {
    slug: 'whatsapp-automation',
    pillar: 'ai',
    workAnchor: 'ai-it',
    posts: ['whatsapp-automation-restaurants-cafes-uae'],
    serviceType: 'WhatsApp Business automation',
    nav: 'WhatsApp automation',
    seoTitle: 'WhatsApp Business API & Automation, UAE | DeepTek',
    description:
      'WhatsApp Business API set-up, chatbots, bookings, order updates, reminders and team inboxes for businesses in the UAE and GCC, in English and Arabic.',
    label: 'WhatsApp automation',
    heading: 'WhatsApp automation for businesses in the UAE.',
    answer:
      'DeepTek sets up WhatsApp automation for businesses in the UAE and the GCC: the official WhatsApp Business Platform (API), automatic replies and menus, bookings and order updates, reminders, shared team inboxes and connections to your CRM or ordering system. We follow WhatsApp’s business rules, so customers opt in and your number stays in good standing.',
    whatLabel: 'In plain words',
    whatHeading: 'Answer every WhatsApp message on time.',
    what: [
      'In the Gulf, many customers would rather send a WhatsApp message than fill in a form or call. When messages pile up, replies come late and enquiries are lost.',
      'The free WhatsApp Business app is enough for many small businesses. When you need several people on one number, automatic replies, bookings or connections to other systems, the WhatsApp Business Platform (API) is the next step. We help you choose, then set up the account, the message templates and the automations.',
      'Meta charges for some messages sent through the platform, by message type and country, and replies within 24 hours of a customer’s message are free. Those charges are paid to Meta through your account; we explain them before you decide.',
    ],
    included: [
      { title: 'App or API advice', body: 'An honest recommendation on whether the free app is enough or the platform is worth it.' },
      { title: 'WhatsApp Business Platform set-up', body: 'Business verification, number set-up, display name and approved message templates.' },
      { title: 'Automatic replies and menus', body: 'Greeting, away messages, quick menus and answers to common questions, optionally with AI.' },
      { title: 'Bookings, orders and reminders', body: 'Booking confirmations, order status updates and appointment reminders customers asked for.' },
      { title: 'Shared team inbox', body: 'Several staff on one number, with chats assigned, labelled and handed over.' },
      { title: 'CRM and system connections', body: 'Chats and leads saved to your CRM, Google Sheets or ordering system.' },
    ],
    forWho: [
      { title: 'Restaurants and cafes', body: 'Orders, table bookings and delivery updates on WhatsApp.' },
      { title: 'Clinics, salons and spas', body: 'Booking confirmations, reminders and fewer missed appointments.' },
      { title: 'Retail and e-commerce', body: 'Order updates, product questions and opted-in offers.' },
      { title: 'Service companies', body: 'Enquiries collected, qualified and passed to the right person.' },
    ],
    steps: [
      { title: 'Free review', body: 'We look at how you use WhatsApp today and what slows your team down.' },
      { title: 'Plan and price', body: 'You get a scope, a fixed set-up price and an estimate of Meta’s message charges.' },
      { title: 'Set-up and testing', body: 'We set up the account, templates and flows and test them with your team.' },
      { title: 'Launch and support', body: 'Your team gets a short training, and we adjust flows as real messages come in.' },
    ],
    areas: 'DeepTek is in Ajman and sets up WhatsApp automation for businesses in every emirate and across the GCC. Meta’s message charges differ by country, so for clients in Saudi Arabia, Qatar, Kuwait, Bahrain and Oman we estimate them for your country before you decide.',
    faqs: [
      {
        q: 'What is the difference between the WhatsApp Business app and the API?',
        a: 'The free app runs on one phone with a few linked devices and simple automatic replies. The WhatsApp Business Platform (API) supports a shared inbox for a team, chatbots, message templates and connections to other systems, and Meta charges for some messages.',
      },
      {
        q: 'How much does WhatsApp charge per message?',
        a: 'Meta charges per delivered template message, with prices that depend on the type (marketing, utility or authentication) and the customer’s country. Replies within 24 hours of a customer’s message are free. We check the current rates for your countries when we prepare your quote.',
      },
      {
        q: 'Can I send offers to all my customers on WhatsApp?',
        a: 'Only to customers who agreed to receive them, and only with approved templates. Sending to people who did not opt in leads to blocks and can restrict your number, so we set up a clear opt-in.',
      },
      {
        q: 'Can I keep my current number?',
        a: 'Usually yes. A number already used in the WhatsApp app can be moved to the platform; chat history on the phone does not move with it, so we plan the switch with you.',
      },
      {
        q: 'Can WhatsApp take restaurant orders?',
        a: 'Yes. Customers can order through a WhatsApp menu or a linked ordering page, and you receive the order with updates sent back to the customer. Our cafe and restaurant ordering page explains the options.',
      },
    ],
  },
  {
    slug: 'ai-video',
    pillar: 'creative',
    workAnchor: 'marketing',
    posts: [],
    serviceType: 'AI video and AI product visuals',
    nav: 'AI video and product visuals',
    seoTitle: 'AI Video & AI Product Photos in Dubai & the UAE | DeepTek',
    description:
      'AI-assisted video ads, product visuals, explainers, voice-overs and dubbing for businesses in the UAE and GCC, with clear rules on rights and consent.',
    label: 'AI video and product visuals',
    heading: 'AI video and AI product visuals for businesses in the UAE.',
    answer:
      'DeepTek produces AI-assisted video and visuals for businesses in the UAE and the GCC: short video ads and Reels, AI product photos and lifestyle scenes, explainer videos, AI voice-overs and Arabic or English dubbing. Every piece is directed and edited by people, uses only faces and voices we have permission to use, and is labelled where platforms require it.',
    whatLabel: 'In plain words',
    whatHeading: 'More content, faster, without cutting corners.',
    what: [
      'AI tools can now create product scenes, animate photos, generate backgrounds and produce natural voice-overs. Used well, they help a small business publish more video and test more ad ideas for less than a full shoot each time.',
      'We use AI where it helps and filming where it is better. A real product still needs to look like the real product, so we start from your own photos or a short shoot and check every result against it.',
      'There are clear limits. We do not copy other brands, use real people’s faces or voices without written consent, or create images of UAE national symbols or public figures without the approval the National Media Authority requires.',
    ],
    included: [
      { title: 'AI video ads and Reels', body: 'Short vertical videos for Instagram, TikTok, Snapchat and YouTube Shorts.' },
      { title: 'AI product photos', body: 'Product shots placed in new scenes, seasons and campaign styles from your real product photos.' },
      { title: 'Explainer and promo videos', body: 'Animated explainers for a service, an app or a new offer.' },
      { title: 'AI voice-over and dubbing', body: 'Natural Arabic and English voice-overs, and dubbing of existing videos into another language.' },
      { title: 'Avatar presenters', body: 'Presenter videos using licensed stock avatars, or your own with your written consent.' },
      { title: 'Editing and captions', body: 'Final edit, music from licensed libraries, captions and versions for each platform.' },
    ],
    forWho: [
      { title: 'E-commerce, perfume and fashion', body: 'Product visuals and short ads for new collections and seasons.' },
      { title: 'Restaurants and cafes', body: 'Menu item videos and seasonal promotions, such as Ramadan and Eid.' },
      { title: 'Real estate', body: 'Project explainers and voice-overs in Arabic and English.' },
      { title: 'Startups and apps', body: 'Product explainers and launch videos without a full production budget.' },
    ],
    steps: [
      { title: 'Brief', body: 'Your product, audience, platforms and the message for each video.' },
      { title: 'Script and look', body: 'A short script and visual direction for you to approve before production.' },
      { title: 'Production and edit', body: 'We generate, film where needed, edit and check every frame against your real product.' },
      { title: 'Delivery', body: 'Final files for each platform, with the rights to use them and AI labels where needed.' },
    ],
    areas: 'AI video is produced online from our office in Ajman, so we deliver to businesses anywhere in the UAE and the GCC. When we need real product photos or a short shoot to start from, we arrange it in the UAE or work from the photos you send.',
    faqs: [
      {
        q: 'Is AI video cheaper than a normal shoot?',
        a: 'Often for short ads, product scenes and many versions of one idea. For people, places and real experiences, filming is usually better, and many projects combine both. We recommend the cheaper way that still looks right.',
      },
      {
        q: 'Do I need to label AI content?',
        a: 'Instagram, Facebook, TikTok and YouTube ask creators to label realistic AI-generated or AI-altered content, and we apply those labels when publishing. Ads must also follow each platform’s policies and UAE media content standards.',
      },
      {
        q: 'Can you make a video with a famous person or a UAE national symbol?',
        a: 'Not without permission. We never use a real person’s face or voice without written consent, and in the UAE, AI images or videos of national symbols or public figures need prior approval from the National Media Authority.',
      },
      {
        q: 'Who owns the videos?',
        a: 'Once the project is paid, you can use the final videos for your business. We use AI tools and music libraries whose terms allow commercial use, and we tell you about any limits before production.',
      },
      {
        q: 'Can you dub our videos into Arabic?',
        a: 'Yes. We translate the script, produce an Arabic or English voice-over and adjust captions, with the translation checked by an Arabic speaker.',
      },
    ],
  },
];

export const arPhase2a: ServicePage[] = [
  {
    ...enPhase2a[0],
    nav: 'وكلاء الذكاء الاصطناعي وروبوتات المحادثة',
    seoTitle: 'وكلاء الذكاء الاصطناعي وروبوتات المحادثة | DeepTek',
    description:
      'روبوتات محادثة وموظفو استقبال ووكلاء بالذكاء الاصطناعي للمواقع وواتساب والفرق الداخلية في الإمارات والخليج، مدرّبون على معلوماتك، بالعربية والإنجليزية.',
    label: 'وكلاء الذكاء الاصطناعي وروبوتات المحادثة',
    heading: 'وكلاء الذكاء الاصطناعي وروبوتات المحادثة للشركات في الإمارات.',
    answer:
      'تبني DeepTek روبوتات محادثة ووكلاء بالذكاء الاصطناعي للشركات الصغيرة والنامية في الإمارات والخليج: مساعدون على الموقع وواتساب يجيبون العملاء، وموظف استقبال ذكي يأخذ الحجوزات، ومساعدون داخليون يجدون الإجابات في مستنداتك. كل مساعد مدرّب على معلوماتك، ويعمل بالعربية والإنجليزية، ويحوّل المحادثة إلى شخص عند الحاجة.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'ماذا يقدّم وكيل الذكاء الاصطناعي لشركة صغيرة.',
    what: [
      'روبوت المحادثة يجيب عن الأسئلة. أما وكيل الذكاء الاصطناعي فيخطو خطوة أبعد: يمكنه مراجعة التقويم وإنشاء حجز والبحث عن طلب أو تحديث سجل، وفق القواعد التي تحددها.',
      'نبدأ من الأسئلة التي يجيب عنها فريقك يومياً والأنظمة التي تستخدمها. ويجيب المساعد فقط من المعلومات التي توافق عليها، مثل خدماتك وأسعارك وساعات العمل وسياساتك، ويقول ذلك بوضوح عندما لا يعرف الإجابة.',
      'تُحوَّل الطلبات المهمة أو غير المعتادة إلى شخص مع نص المحادثة. ويمكنك قراءة كل محادثة، ونراجع الإجابات معك قبل الإطلاق وبعده.',
    ],
    included: [
      { title: 'مساعد محادثة على الموقع', body: 'يجيب عن الأسئلة الشائعة ويقترح الخدمة المناسبة ويجمع الاستفسارات على مدار الساعة.' },
      { title: 'موظف استقبال ذكي', body: 'يأخذ الحجوزات ويعدّلها ويرسل التذكيرات ويجيب عن الأسئلة المعتادة عبر المحادثة أو واتساب.' },
      { title: 'مساعد معرفة داخلي', body: 'يساعد فريقك في إيجاد الإجابات في سياساتك وقوائم الأسعار والمستندات.' },
      { title: 'ربط بأدواتك', body: 'التقويمات وأنظمة إدارة العملاء وجداول Google وأنظمة الحجز والطلبات عبر روابطها الرسمية.' },
      { title: 'العربية والإنجليزية', body: 'يرد بلغة العميل، مع مراجعة الإجابات العربية من حيث الأسلوب والدقة.' },
      { title: 'المتابعة والتحسين', body: 'مراجعة شهرية للمحادثات وتصحيح الإجابات الخاطئة وإضافة الأسئلة الجديدة.' },
    ],
    forWho: [
      { title: 'العيادات والصالونات', body: 'الحجوزات والتذكيرات والإجابات عن الخدمات والأسعار وساعات العمل.' },
      { title: 'المطاعم والمقاهي', body: 'أسئلة القائمة وحجوزات الطاولات وحالة الطلبات.' },
      { title: 'العقارات وشركات الخدمات', body: 'إجابة سريعة عن أسئلة العملاء المحتملين وتحويل الجادين منهم إلى فريقك.' },
      { title: 'الفرق النامية', body: 'مساعد داخلي يجيب عن أسئلة الموارد البشرية والإجراءات من مستنداتك.' },
    ],
    steps: [
      { title: 'مكالمة تعريفية مجانية', body: 'نحدد الأسئلة والمهام التي تستهلك وقت فريقك ونتفق على ما يفعله المساعد وما لا يفعله.' },
      { title: 'النطاق والسعر', body: 'تحصل على نطاق عمل مكتوب وسعر إعداد ثابت وتكاليف التشغيل الشهرية.' },
      { title: 'البناء والاختبار', body: 'نبنيه على معلوماتك ونختبره بأسئلة حقيقية باللغتين قبل أن يراه أي شخص من الخارج.' },
      { title: 'الإطلاق والمراجعة', body: 'يبدأ العمل مع تحويل واضح إلى الموظفين، ونراجع المحادثات معك كل شهر.' },
    ],
    areas: 'نبني المساعدات من مكتبنا في عجمان، ويسير المشروع كله عبر الإنترنت: ترسل لنا مستنداتك والأسئلة الشائعة، ونختبر المساعد معك عبر مشاركة الشاشة. وبهذه الطريقة نعمل مع الشركات في أنحاء الإمارات وفي السعودية وقطر والكويت والبحرين وعُمان، بالعربية أو الإنجليزية أو بكلتيهما.',
    faqs: [
      {
        q: 'ما الفرق بين روبوت المحادثة ووكيل الذكاء الاصطناعي؟',
        a: 'روبوت المحادثة يجيب عن الأسئلة. أما الوكيل فيمكنه أيضاً تنفيذ إجراءات، مثل حجز موعد أو مراجعة طلب، ضمن الحدود التي تضعها. وتبدأ شركات كثيرة بالإجابات ثم تضيف الإجراءات لاحقاً.',
      },
      {
        q: 'هل سيخترع الذكاء الاصطناعي إجابات؟',
        a: 'أي ذكاء اصطناعي قد يخطئ، لذلك نحصر المساعد في المعلومات التي توافق عليها، ونوجّهه ليقول عندما لا يعرف، ونحوّل الأسئلة الصعبة إلى شخص، ونراجع المحادثات بانتظام. ولا ينبغي أن يقدم نصائح طبية أو قانونية أو مالية.',
      },
      {
        q: 'هل يعمل بالعربية؟',
        a: 'نعم. يرد بالعربية أو الإنجليزية حسب لغة العميل، ونراجع الإجابات العربية من حيث الأسلوب والدقة أثناء الاختبار.',
      },
      {
        q: 'كم تكلفة تشغيله؟',
        a: 'هناك سعر إعداد لمرة واحدة وتكاليف تشغيل شهرية تعتمد على نموذج الذكاء الاصطناعي وعدد المحادثات والمنصات المستخدمة مثل واتساب. وترى الاثنين في عرض السعر قبل بدء البناء.',
      },
      {
        q: 'ماذا يحدث لبيانات العملاء؟',
        a: 'نستخدم الخطط التجارية لمزودي ذكاء اصطناعي معروفين، ونجمع فقط ما تحتاجه المهمة، ونعدّ النظام بما يتوافق مع قانون حماية البيانات الشخصية في الإمارات. وتبقى بياناتك وسجل المحادثات ملكاً لك.',
      },
    ],
  },
  {
    ...enPhase2a[1],
    nav: 'أتمتة واتساب',
    seoTitle: 'واتساب للأعمال (API) والأتمتة في دبي والإمارات | DeepTek',
    description:
      'إعداد منصة واتساب للأعمال (API) وروبوتات المحادثة والحجوزات وتحديثات الطلبات والتذكيرات وصندوق الوارد المشترك للشركات في الإمارات والخليج، بالعربية والإنجليزية.',
    label: 'أتمتة واتساب',
    heading: 'أتمتة واتساب للشركات في الإمارات.',
    answer:
      'تعدّ DeepTek أتمتة واتساب للشركات في الإمارات والخليج: منصة واتساب للأعمال الرسمية (API)، والردود والقوائم التلقائية، والحجوزات وتحديثات الطلبات، والتذكيرات، وصندوق الوارد المشترك للفريق، والربط بنظام إدارة العملاء أو نظام الطلبات. ونلتزم بقواعد واتساب للأعمال، فيوافق العملاء على استلام الرسائل ويبقى رقمك في وضع جيد.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'رد على كل رسالة واتساب في وقتها.',
    what: [
      'في الخليج، يفضّل كثير من العملاء إرسال رسالة واتساب بدلاً من تعبئة نموذج أو الاتصال. وعندما تتراكم الرسائل تتأخر الردود وتضيع الاستفسارات.',
      'يكفي تطبيق واتساب للأعمال المجاني كثيراً من الشركات الصغيرة. وعندما تحتاج إلى عدة موظفين على رقم واحد أو ردود تلقائية أو حجوزات أو ربط بأنظمة أخرى، تكون منصة واتساب للأعمال (API) الخطوة التالية. نساعدك في الاختيار، ثم نعدّ الحساب وقوالب الرسائل والأتمتة.',
      'تفرض Meta رسوماً على بعض الرسائل المرسلة عبر المنصة حسب نوع الرسالة والدولة، والردود خلال 24 ساعة من رسالة العميل مجانية. وتُدفع هذه الرسوم إلى Meta عبر حسابك، ونشرحها لك قبل أن تقرر.',
    ],
    included: [
      { title: 'نصيحة بين التطبيق والمنصة', body: 'توصية صريحة إن كان التطبيق المجاني يكفي أو إن كانت المنصة تستحق.' },
      { title: 'إعداد منصة واتساب للأعمال', body: 'توثيق النشاط التجاري وإعداد الرقم واسم العرض وقوالب الرسائل المعتمدة.' },
      { title: 'الردود والقوائم التلقائية', body: 'رسائل الترحيب وخارج الدوام والقوائم السريعة وإجابات الأسئلة الشائعة، مع الذكاء الاصطناعي عند الحاجة.' },
      { title: 'الحجوزات والطلبات والتذكيرات', body: 'تأكيد الحجوزات وتحديثات حالة الطلب وتذكيرات المواعيد التي طلبها العملاء.' },
      { title: 'صندوق وارد مشترك للفريق', body: 'عدة موظفين على رقم واحد مع توزيع المحادثات وتصنيفها وتحويلها.' },
      { title: 'الربط بالأنظمة', body: 'حفظ المحادثات والعملاء المحتملين في نظام إدارة العملاء أو جداول Google أو نظام الطلبات.' },
    ],
    forWho: [
      { title: 'المطاعم والمقاهي', body: 'الطلبات وحجوزات الطاولات وتحديثات التوصيل عبر واتساب.' },
      { title: 'العيادات والصالونات والمنتجعات', body: 'تأكيد الحجوزات والتذكيرات وتقليل المواعيد الفائتة.' },
      { title: 'التجزئة والتجارة الإلكترونية', body: 'تحديثات الطلبات وأسئلة المنتجات والعروض لمن وافق على استلامها.' },
      { title: 'شركات الخدمات', body: 'جمع الاستفسارات وتصنيفها وتحويلها إلى الشخص المناسب.' },
    ],
    steps: [
      { title: 'مراجعة مجانية', body: 'ننظر في طريقة استخدامك لواتساب اليوم وما يبطئ فريقك.' },
      { title: 'الخطة والسعر', body: 'تحصل على نطاق عمل وسعر إعداد ثابت وتقدير لرسوم رسائل Meta.' },
      { title: 'الإعداد والاختبار', body: 'نعدّ الحساب والقوالب والمسارات ونختبرها مع فريقك.' },
      { title: 'الإطلاق والدعم', body: 'يحصل فريقك على تدريب قصير، ونعدّل المسارات مع وصول الرسائل الحقيقية.' },
    ],
    areas: 'مقر DeepTek في عجمان، ونجهز أتمتة واتساب للشركات في كل الإمارات ودول الخليج. تختلف رسوم رسائل Meta من دولة إلى أخرى، لذلك نقدّرها لعملائنا في السعودية وقطر والكويت والبحرين وعُمان حسب بلدهم قبل أن يقرروا.',
    faqs: [
      {
        q: 'ما الفرق بين تطبيق واتساب للأعمال والمنصة (API)؟',
        a: 'التطبيق المجاني يعمل على هاتف واحد مع عدد قليل من الأجهزة المرتبطة وردود تلقائية بسيطة. أما منصة واتساب للأعمال (API) فتدعم صندوق وارد مشتركاً للفريق وروبوتات المحادثة وقوالب الرسائل والربط بأنظمة أخرى، وتفرض Meta رسوماً على بعض الرسائل.',
      },
      {
        q: 'كم يتقاضى واتساب عن كل رسالة؟',
        a: 'تحتسب Meta رسوماً على كل رسالة قالب تُسلَّم، وتعتمد الأسعار على النوع (تسويقية أو خدمية أو للتحقق) وعلى دولة العميل. والردود خلال 24 ساعة من رسالة العميل مجانية. ونراجع الأسعار الحالية لدولك عند إعداد عرض السعر.',
      },
      {
        q: 'هل يمكنني إرسال العروض لكل عملائي على واتساب؟',
        a: 'فقط للعملاء الذين وافقوا على استلامها، وفقط بقوالب معتمدة. فالإرسال لمن لم يوافق يؤدي إلى الحظر وقد يقيّد رقمك، لذلك نعدّ طريقة موافقة واضحة.',
      },
      {
        q: 'هل يمكنني الاحتفاظ برقمي الحالي؟',
        a: 'غالباً نعم. يمكن نقل رقم مستخدم في تطبيق واتساب إلى المنصة، لكن سجل المحادثات على الهاتف لا ينتقل معه، لذلك نخطط للانتقال معك.',
      },
      {
        q: 'هل يمكن استقبال طلبات المطعم عبر واتساب؟',
        a: 'نعم. يطلب العملاء عبر قائمة في واتساب أو صفحة طلبات مرتبطة، وتستلم الطلب وتُرسل التحديثات إلى العميل. وتشرح صفحة أنظمة الطلب للمقاهي والمطاعم الخيارات المتاحة.',
      },
    ],
  },
  {
    ...enPhase2a[2],
    nav: 'فيديو ومرئيات المنتجات بالذكاء الاصطناعي',
    seoTitle: 'فيديو وصور منتجات بالذكاء الاصطناعي في الإمارات | DeepTek',
    description:
      'إعلانات فيديو وصور منتجات وفيديوهات توضيحية وتعليق صوتي ودبلجة بمساعدة الذكاء الاصطناعي للشركات في الإمارات والخليج، مع قواعد واضحة للحقوق والموافقات.',
    label: 'فيديو ومرئيات المنتجات بالذكاء الاصطناعي',
    heading: 'الفيديو ومرئيات المنتجات بالذكاء الاصطناعي للشركات في الإمارات.',
    answer:
      'تنتج DeepTek فيديوهات ومرئيات بمساعدة الذكاء الاصطناعي للشركات في الإمارات والخليج: إعلانات فيديو قصيرة وريلز، وصور منتجات ومشاهد استخدام بالذكاء الاصطناعي، وفيديوهات توضيحية، وتعليقاً صوتياً ودبلجة بالعربية أو الإنجليزية. كل عمل يُوجَّه ويُحرَّر بأيدي أشخاص، ولا يستخدم إلا وجوهاً وأصواتاً لدينا إذن باستخدامها، ويُوسَم حيث تشترط المنصات ذلك.',
    whatLabel: 'بكلمات بسيطة',
    whatHeading: 'محتوى أكثر وأسرع، من دون تنازلات.',
    what: [
      'أصبحت أدوات الذكاء الاصطناعي قادرة على إنشاء مشاهد للمنتجات وتحريك الصور وتوليد الخلفيات وإنتاج تعليق صوتي طبيعي. وعند استخدامها جيداً تساعد الشركة الصغيرة على نشر فيديو أكثر واختبار أفكار إعلانية أكثر بتكلفة أقل من تصوير كامل في كل مرة.',
      'نستخدم الذكاء الاصطناعي حيث يفيد، والتصوير حيث يكون أفضل. فالمنتج الحقيقي يجب أن يبدو كما هو، لذلك نبدأ من صورك الحقيقية أو جلسة تصوير قصيرة ونطابق كل نتيجة معها.',
      'وهناك حدود واضحة: لا ننسخ علامات تجارية أخرى، ولا نستخدم وجوه أشخاص حقيقيين أو أصواتهم دون موافقة مكتوبة، ولا ننشئ صوراً للرموز الوطنية الإماراتية أو الشخصيات العامة دون الموافقة التي يشترطها الهيئة الوطنية للإعلام.',
    ],
    included: [
      { title: 'إعلانات فيديو وريلز بالذكاء الاصطناعي', body: 'فيديوهات عمودية قصيرة لإنستغرام وتيك توك وسناب شات ويوتيوب شورتس.' },
      { title: 'صور منتجات بالذكاء الاصطناعي', body: 'صور منتجاتك الحقيقية في مشاهد ومواسم وأساليب حملات جديدة.' },
      { title: 'فيديوهات توضيحية وترويجية', body: 'فيديوهات متحركة تشرح خدمة أو تطبيقاً أو عرضاً جديداً.' },
      { title: 'تعليق صوتي ودبلجة', body: 'تعليق صوتي طبيعي بالعربية والإنجليزية، ودبلجة الفيديوهات الحالية إلى لغة أخرى.' },
      { title: 'مقدّمون افتراضيون', body: 'فيديوهات بمقدّمين افتراضيين مرخّصين، أو بشخصيتك أنت بموافقتك المكتوبة.' },
      { title: 'المونتاج والترجمة النصية', body: 'المونتاج النهائي وموسيقى من مكتبات مرخّصة وترجمة نصية ونسخ لكل منصة.' },
    ],
    forWho: [
      { title: 'التجارة الإلكترونية والعطور والأزياء', body: 'مرئيات المنتجات وإعلانات قصيرة للمجموعات والمواسم الجديدة.' },
      { title: 'المطاعم والمقاهي', body: 'فيديوهات أطباق القائمة والعروض الموسمية مثل رمضان والعيد.' },
      { title: 'العقارات', body: 'فيديوهات توضيحية للمشاريع وتعليق صوتي بالعربية والإنجليزية.' },
      { title: 'الشركات الناشئة والتطبيقات', body: 'فيديوهات تشرح المنتج وتعلن الإطلاق دون ميزانية إنتاج كاملة.' },
    ],
    steps: [
      { title: 'الموجز', body: 'منتجك وجمهورك ومنصاتك والرسالة المطلوبة من كل فيديو.' },
      { title: 'النص والأسلوب', body: 'نص قصير وتوجيه بصري توافق عليهما قبل الإنتاج.' },
      { title: 'الإنتاج والمونتاج', body: 'نولّد ونصوّر عند الحاجة ونحرّر ونطابق كل لقطة مع منتجك الحقيقي.' },
      { title: 'التسليم', body: 'ملفات نهائية لكل منصة مع حقوق الاستخدام ووسم الذكاء الاصطناعي حيث يلزم.' },
    ],
    areas: 'ننتج فيديو الذكاء الاصطناعي عبر الإنترنت من مكتبنا في عجمان، لذلك نسلّم للشركات في أي مكان في الإمارات والخليج. وعندما نحتاج صوراً حقيقية للمنتج أو تصويراً قصيراً كنقطة بداية، نرتبه داخل الإمارات أو نعمل من الصور التي ترسلها.',
    faqs: [
      {
        q: 'هل فيديو الذكاء الاصطناعي أرخص من التصوير العادي؟',
        a: 'غالباً في الإعلانات القصيرة ومشاهد المنتجات والنسخ المتعددة لفكرة واحدة. أما الأشخاص والأماكن والتجارب الحقيقية فالتصوير فيها أفضل عادة، وكثير من المشاريع تجمع بين الاثنين. ونوصي بالطريقة الأوفر التي تبقى مقنعة.',
      },
      {
        q: 'هل يجب وسم محتوى الذكاء الاصطناعي؟',
        a: 'تطلب إنستغرام وفيسبوك وتيك توك ويوتيوب وسم المحتوى الواقعي المُنشأ أو المعدَّل بالذكاء الاصطناعي، ونطبّق هذا الوسم عند النشر. ويجب أن تلتزم الإعلانات أيضاً بسياسات كل منصة وبمعايير المحتوى الإعلامي في الإمارات.',
      },
      {
        q: 'هل يمكنكم إنتاج فيديو بشخصية مشهورة أو رمز وطني إماراتي؟',
        a: 'ليس دون إذن. لا نستخدم وجه شخص حقيقي أو صوته دون موافقة مكتوبة، وفي الإمارات تحتاج صور الرموز الوطنية أو الشخصيات العامة وفيديوهاتها المنشأة بالذكاء الاصطناعي إلى موافقة مسبقة من الهيئة الوطنية للإعلام.',
      },
      {
        q: 'لمن تعود ملكية الفيديوهات؟',
        a: 'بعد سداد قيمة المشروع يمكنك استخدام الفيديوهات النهائية لأعمالك. ونستخدم أدوات ذكاء اصطناعي ومكتبات موسيقى تسمح شروطها بالاستخدام التجاري، ونخبرك بأي قيود قبل الإنتاج.',
      },
      {
        q: 'هل يمكنكم دبلجة فيديوهاتنا إلى العربية؟',
        a: 'نعم. نترجم النص وننتج تعليقاً صوتياً بالعربية أو الإنجليزية ونعدّل الترجمة النصية، مع مراجعة الترجمة من متحدث بالعربية.',
      },
    ],
  },
];
