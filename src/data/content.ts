/**
 * ──────────────────────────────────────────────────────────────────────────
 *  SITE CONTENT — the ONE file you edit to update the whole portfolio.
 * ──────────────────────────────────────────────────────────────────────────
 *  • Every visible text is a bilingual pair:  { en: '...', ar: '...' }
 *  • Anything marked [placeholder] is sample text — replace it with the truth.
 *  • Leave a social link as '' and it disappears everywhere automatically.
 *  • To add a project: copy one object in `projects`, change the `slug`, done.
 *  • Images live in /public/images. Paths here start with "/images/...".
 *
 *  Honesty rule: never put invented numbers, clients or testimonials here.
 *  If you have no metric, describe the outcome qualitatively.
 */

export type Lang = 'en' | 'ar';
/** A string in both languages. */
export type L = Record<Lang, string>;

export type Category = 'Branding' | 'Social' | 'Print' | 'Web';

export interface ImageRef {
  src: string;
  alt: L;
  /** Intrinsic size — prevents layout shift. Match your real image. */
  width: number;
  height: number;
}

export interface Project {
  /** URL part: /work/<slug> — lowercase, no spaces. */
  slug: string;
  title: L;
  category: Category;
  /** One-line result shown on the card. */
  tagline: L;
  /** Is this project still being built? Shows an "In progress" badge. */
  inProgress?: boolean;
  /** Cards are shown in this order (lowest first). */
  order: number;
  /** Card layout in the bento grid. */
  size: 'wide' | 'regular';
  cover: ImageRef;
  summary: { role: L; tools: string[]; timeline: L; outcome: L };
  problem: L;
  process: L[]; // each entry is one short paragraph / step
  /** Optional sketches / iterations shown under the process steps. */
  processImages?: ImageRef[];
  /** Large final images. */
  gallery: ImageRef[];
  result: L;
  learned: L;
  /** Only for web projects: */
  liveUrl?: string;
  codeUrl?: string;
}

// ─────────────────────────────  PERSONAL  ─────────────────────────────

export const person = {
  name: { en: 'Mohanad Soleman', ar: 'مهنّد سليمان' } as L,
  initials: 'MS',
  /** Used in the footer + JSON-LD. */
  jobTitle: { en: 'Graphic Designer & Junior Web Developer', ar: 'مصمم جرافيك ومطور ويب مبتدئ' } as L,
  location: { en: 'Giza, Egypt', ar: 'الجيزة، مصر' } as L,
  /** [placeholder] edit the places you'd work. */
  openTo: {
    en: 'Open to remote and on-site roles — Cairo, the Gulf, or anywhere.',
    ar: 'متاح للعمل عن بُعد أو من مقر الشركة — القاهرة أو الخليج أو أي مكان.',
  } as L,
  availability: {
    en: 'Open to full-time roles and freelance projects',
    ar: 'متاح لوظائف بدوام كامل ومشاريع حرة',
  } as L,
  headline: {
    en: 'Graphic designer who builds for the web — brand identities, visuals, and the websites that carry them.',
    ar: 'مصمم جرافيك يبني للويب — هويات بصرية وتصاميم ومواقع تحملها.',
  } as L,
  intro: {
    en: 'I design the logo, the posts and the price tags — then code the website that puts them all in one place.',
    ar: 'أصمّم الشعار والمنشورات وبطاقات الأسعار، ثم أبرمج الموقع الذي يجمعها كلها في مكان واحد.',
  } as L,
  /** Replace with a real portrait: /public/images/portrait.webp */
  portrait: {
    src: '/images/portrait.svg',
    alt: { en: 'Portrait of Mohanad Soleman [placeholder]', ar: 'صورة شخصية لمهنّد سليمان [نموذجية]' } as L,
    width: 800,
    height: 1000,
  } as ImageRef,
  siteUrl: 'https://mohanadsoleman.com', // your final domain (used in SEO + sitemap)
};

/** Leave '' to hide. WhatsApp: digits only with country code, e.g. 201001234567. */
export const links = {
  email: '', // e.g. 'hello@mohanadsoleman.com'
  linkedin: 'https://www.linkedin.com/in/mohanad-x',
  behance: '',
  dribbble: '',
  github: '',
  instagram: '',
  whatsapp: '',
  cv: '', // e.g. '/Mohanad-Soleman-CV.pdf' (put the PDF in /public)
};

/** Contact form endpoint. Create a free form at formspree.io and paste e.g. 'https://formspree.io/f/abcdwxyz'.
 *  While empty, the form opens the visitor's email app instead. */
export const formEndpoint = '';

// ─────────────────────────────  ABOUT  ─────────────────────────────

export const about = {
  /** Each string is one short paragraph. */
  story: [
    {
      en: 'I started in retail — selling phones at AH Mobile Store in Biala. Standing at the counter taught me what customers actually notice, and what makes a shop feel trustworthy.',
      ar: 'بدأت في البيع بالتجزئة — أبيع الهواتف في متجر AH Mobile في بيالا. الوقوف على الكاونتر علّمني ما يلاحظه العملاء فعلاً، وما يجعل المتجر موثوقاً.',
    },
    {
      en: 'When the store needed a look of its own, I took it on. I was promoted to Graphic Designer & Accountant and built its whole brand identity, from the logo to the price tags.',
      ar: 'عندما احتاج المتجر إلى هوية خاصة به، توليت المهمة. رُقّيت إلى مصمم جرافيك ومحاسب، وصممت هويته البصرية كاملةً من الشعار إلى بطاقات الأسعار.',
    },
    {
      en: 'Before that, I studied Computer Applications at Osmania University in India, then finished a full-stack web bootcamp. Design and code are two halves of one craft for me.',
      ar: 'قبل ذلك درست تطبيقات الحاسب في جامعة عثمانية بالهند، ثم أكملت بوتكامب تطوير الويب المتكامل. التصميم والبرمجة عندي نصفان لحرفة واحدة.',
    },
  ] as L[],
  /** Shown under the label "Looking for". */
  lookingFor: {
    en: 'A junior role on a brand, design or front-end team where I can design and ship.',
    ar: 'وظيفة مبتدئة في فريق علامة تجارية أو تصميم أو واجهات أمامية، أصمّم فيها وأُنجز.',
  } as L,
};

// ─────────────────────────  EXPERIENCE & EDUCATION  ─────────────────────────

export interface TimelineItem {
  kind: 'work' | 'edu' | 'training';
  period: L;
  title: L;
  org: L;
  place?: L;
  points?: L[];
}

export const timeline: TimelineItem[] = [
  {
    kind: 'work',
    period: { en: 'Jun 2024 – Jun 2025', ar: 'يونيو 2024 – يونيو 2025' },
    title: { en: 'Graphic Designer & Accountant', ar: 'مصمم جرافيك ومحاسب' },
    org: { en: 'AH Mobile Store (Ahmed Habib)', ar: 'متجر AH Mobile (أحمد حبيب)' },
    place: { en: 'Biala, Egypt', ar: 'بيالا، مصر' },
    points: [
      { en: 'Promoted from Sales Associate to Graphic Designer & Accountant.', ar: 'رُقّيت من مساعد مبيعات إلى مصمم جرافيك ومحاسب.' },
      // [placeholder] list what you actually made:
      { en: 'Designed the full brand identity: logo, colours, signage, social posts, price tags. [edit to match reality]', ar: 'صممت الهوية البصرية كاملة: الشعار والألوان واللافتات ومنشورات التواصل وبطاقات الأسعار. [عدّل بما يطابق الواقع]' },
    ],
  },
  {
    kind: 'training',
    period: { en: '2023', ar: '2023' },
    title: { en: 'The Complete Full-Stack Web Development Bootcamp', ar: 'بوتكامب تطوير الويب المتكامل' },
    org: { en: 'Angela Yu · Udemy', ar: 'أنجيلا يو · Udemy' },
  },
  {
    kind: 'edu',
    period: { en: '2019 – 2023', ar: '2019 – 2023' },
    title: { en: 'Bachelor of Computer Applications (BCA)', ar: 'بكالوريوس تطبيقات الحاسب (BCA)' },
    org: { en: 'Osmania University', ar: 'جامعة عثمانية' },
    place: { en: 'India', ar: 'الهند' },
  },
];

// ─────────────────────────────  SKILLS  ─────────────────────────────
// Product names are not translated. `short` is the 2-letter tile shown as the icon.

export interface Skill {
  name: string;
  short: string;
}

export const skills: { design: Skill[]; development: Skill[] } = {
  // [placeholder] edit both lists to match what you really use
  design: [
    { name: 'Photoshop', short: 'Ps' },
    { name: 'Illustrator', short: 'Ai' },
    { name: 'Figma', short: 'Fg' },
    { name: 'Canva', short: 'Cv' },
    { name: 'InDesign', short: 'Id' },
  ],
  development: [
    { name: 'HTML', short: 'Ht' },
    { name: 'CSS', short: 'Cs' },
    { name: 'JavaScript', short: 'Js' },
    { name: 'React', short: 'Re' },
    { name: 'Node.js', short: 'No' },
    { name: 'Express', short: 'Ex' },
    { name: 'Supabase', short: 'Sb' },
    { name: 'Git', short: 'Gt' },
  ],
};

export const languages: { name: L; level: L }[] = [
  { name: { en: 'Arabic', ar: 'العربية' }, level: { en: 'Native', ar: 'اللغة الأم' } },
  { name: { en: 'English', ar: 'الإنجليزية' }, level: { en: 'Professional [edit level]', ar: 'مهنية [عدّل المستوى]' } },
];

// ─────────────────────────────  PROJECTS  ─────────────────────────────
// Placeholder covers are generated SVG art in /public/images. Swap for your own.

const ph = (n: string, w = 1600, h = 1000, alt: L): ImageRef => ({ src: `/images/${n}.svg`, alt, width: w, height: h });

export const projects: Project[] = [
  {
    slug: 'ah-mobile-store-brand',
    title: { en: 'AH Mobile Store — Brand Identity', ar: 'متجر AH Mobile — الهوية البصرية' },
    category: 'Branding',
    tagline: {
      en: 'One consistent look for a phone store, from the sign above the door to the price tag. [placeholder]',
      ar: 'هوية موحدة لمتجر هواتف، من اللافتة فوق الباب إلى بطاقة السعر. [نموذجي]',
    },
    order: 1,
    size: 'wide',
    cover: ph('cover-ah', 1600, 1000, { en: 'AH Mobile Store brand identity cover [placeholder]', ar: 'غلاف الهوية البصرية لمتجر AH Mobile [نموذجي]' }),
    summary: {
      role: { en: 'Graphic Designer (in-house)', ar: 'مصمم جرافيك (داخل المتجر)' },
      tools: ['Illustrator', 'Photoshop', 'Canva'], // [placeholder]
      timeline: { en: 'Jun 2024 – Jun 2025', ar: 'يونيو 2024 – يونيو 2025' },
      outcome: { en: 'A single, recognisable look across the store, social media and print. [edit]', ar: 'مظهر واحد معروف عبر المتجر ووسائل التواصل والمطبوعات. [عدّل]' },
    },
    problem: {
      en: '[placeholder] The store had no consistent look: every sign, post and price tag was made differently, so customers could not tell it apart from the shops next door.',
      ar: '[نموذجي] لم يكن للمتجر مظهر موحد: كل لافتة ومنشور وبطاقة سعر صُنعت بشكل مختلف، فلم يستطع العملاء تمييزه عن المتاجر المجاورة.',
    },
    process: [
      { en: '[placeholder] Research — I looked at nearby shops and wrote down what customers asked for most.', ar: '[نموذجي] البحث — راقبت المتاجر المجاورة ودوّنت ما يطلبه العملاء أكثر.' },
      { en: '[placeholder] Sketches — pencil logo ideas first, then the three strongest in vector.', ar: '[نموذجي] الرسومات — أفكار الشعار بالقلم أولاً، ثم أقوى ثلاثة بالفيكتور.' },
      { en: '[placeholder] Decisions — one bold colour, one typeface, and strict spacing rules so anyone can reuse it.', ar: '[نموذجي] القرارات — لون جريء واحد وخط واحد وقواعد مسافات صارمة ليسهل على أي أحد استخدامها.' },
    ],
    processImages: [
      ph('process-ah-1', 1600, 1000, { en: 'Logo sketches and iterations [placeholder]', ar: 'رسومات الشعار ومراحل تطويره [نموذجي]' }),
    ],
    gallery: [
      ph('gallery-ah-1', 1600, 1000, { en: 'Logo and colour palette [placeholder]', ar: 'الشعار ولوحة الألوان [نموذجي]' }),
      ph('gallery-ah-2', 1600, 1000, { en: 'Signage and price tags [placeholder]', ar: 'اللافتات وبطاقات الأسعار [نموذجي]' }),
    ],
    result: {
      en: '[placeholder] Write the real outcome honestly — e.g. what the owner said, how the store looks now, what you reuse every week. No invented numbers.',
      ar: '[نموذجي] اكتب النتيجة الحقيقية بصدق — مثلاً ما قاله المالك، وكيف يبدو المتجر الآن. بدون أرقام مخترعة.',
    },
    learned: {
      en: '[placeholder] A brand is a set of rules other people can follow without you.',
      ar: '[نموذجي] الهوية مجموعة قواعد يستطيع الآخرون اتباعها بدونك.',
    },
  },
  {
    slug: 'social-media-campaign',
    title: { en: 'Social Media Campaign', ar: 'حملة وسائل التواصل' },
    category: 'Social',
    tagline: { en: 'A set of post templates the store could reuse every week. [placeholder]', ar: 'قوالب منشورات يعيد المتجر استخدامها كل أسبوع. [نموذجي]' },
    order: 2,
    size: 'regular',
    cover: ph('cover-social', 1200, 1200, { en: 'Social media post templates [placeholder]', ar: 'قوالب منشورات التواصل [نموذجي]' }),
    summary: {
      role: { en: 'Designer', ar: 'مصمم' },
      tools: ['Photoshop', 'Canva'],
      timeline: { en: '[placeholder] 2025', ar: '[نموذجي] 2025' },
      outcome: { en: 'Faster, more consistent posting. [edit]', ar: 'نشر أسرع وأكثر اتساقاً. [عدّل]' },
    },
    problem: { en: '[placeholder] Posts looked different every day and took too long to make.', ar: '[نموذجي] كانت المنشورات تبدو مختلفة كل يوم وتستغرق وقتاً طويلاً.' },
    process: [
      { en: '[placeholder] Defined a grid and three post types: offer, product, announcement.', ar: '[نموذجي] حددت شبكة وثلاثة أنواع: عرض ومنتج وإعلان.' },
      { en: '[placeholder] Built editable templates anyone on the team could use.', ar: '[نموذجي] بنيت قوالب قابلة للتعديل يستخدمها أي فرد في الفريق.' },
    ],
    gallery: [ph('gallery-social-1', 1600, 1000, { en: 'Post template set [placeholder]', ar: 'مجموعة قوالب المنشورات [نموذجي]' })],
    result: { en: '[placeholder] Describe the real change in how the team posts.', ar: '[نموذجي] صف التغيير الحقيقي في طريقة نشر الفريق.' },
    learned: { en: '[placeholder] Templates save more time than talent.', ar: '[نموذجي] القوالب توفر وقتاً أكثر من الموهبة.' },
  },
  {
    slug: 'portfolio-website',
    title: { en: 'This Portfolio Website', ar: 'موقع البورتفوليو هذا' },
    category: 'Web',
    tagline: { en: 'Bilingual, accessible, data-driven site built with React and Tailwind.', ar: 'موقع ثنائي اللغة وسهل الوصول مبني بـ React وTailwind.' },
    order: 3,
    size: 'regular',
    cover: ph('cover-web', 1600, 1000, { en: 'Portfolio website screenshot [placeholder]', ar: 'لقطة من موقع البورتفوليو [نموذجي]' }),
    summary: {
      role: { en: 'Design & development', ar: 'تصميم وتطوير' },
      tools: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      timeline: { en: '2026', ar: '2026' },
      outcome: { en: 'A fast, bilingual site whose content lives in one file.', ar: 'موقع سريع بلغتين محتواه في ملف واحد.' },
    },
    problem: { en: 'I needed one place that shows design and code work together, in Arabic and English.', ar: 'احتجت مكاناً واحداً يعرض أعمال التصميم والبرمجة معاً بالعربية والإنجليزية.' },
    process: [
      { en: 'Content-first: every text, link and project lives in one typed data file.', ar: 'المحتوى أولاً: كل نص ورابط ومشروع في ملف بيانات واحد.' },
      { en: 'Right-to-left is built in using logical CSS properties, not patched on afterwards.', ar: 'دعم اليمين لليسار مدمج باستخدام خصائص CSS المنطقية، لا مرقّع لاحقاً.' },
    ],
    gallery: [ph('gallery-web-1', 1600, 1000, { en: 'Work grid in Arabic [placeholder]', ar: 'شبكة الأعمال بالعربية [نموذجي]' })],
    result: { en: 'Adding a project takes one object in one file.', ar: 'إضافة مشروع تتطلب كائناً واحداً في ملف واحد.' },
    learned: { en: 'Good defaults (semantic HTML, logical properties) beat late fixes.', ar: 'الإعدادات الجيدة من البداية أفضل من الإصلاحات المتأخرة.' },
    liveUrl: '', // [placeholder] your deployed URL
    codeUrl: '', // [placeholder] your GitHub repo
  },
  {
    slug: 'full-stack-app',
    title: { en: 'Full-Stack App', ar: 'تطبيق متكامل' },
    category: 'Web',
    inProgress: true,
    tagline: { en: 'A Node + Express + database app from the bootcamp, being extended. [placeholder]', ar: 'تطبيق Node وExpress وقاعدة بيانات من البوتكامب، قيد التطوير. [نموذجي]' },
    order: 4,
    size: 'wide',
    cover: ph('cover-app', 1600, 1000, { en: 'Full-stack app preview [placeholder]', ar: 'معاينة التطبيق المتكامل [نموذجي]' }),
    summary: {
      role: { en: 'Developer', ar: 'مطور' },
      tools: ['Node.js', 'Express', 'JavaScript'],
      timeline: { en: 'In progress', ar: 'قيد التنفيذ' },
      outcome: { en: '[placeholder] Describe what works today.', ar: '[نموذجي] صف ما يعمل اليوم.' },
    },
    problem: { en: '[placeholder] What problem does the app solve?', ar: '[نموذجي] ما المشكلة التي يحلها التطبيق؟' },
    process: [{ en: '[placeholder] Outline the steps you took.', ar: '[نموذجي] لخّص الخطوات التي اتبعتها.' }],
    gallery: [ph('gallery-app-1', 1600, 1000, { en: 'App screen [placeholder]', ar: 'شاشة التطبيق [نموذجي]' })],
    result: { en: '[placeholder] Honest status: what is done, what is next.', ar: '[نموذجي] الحالة بصدق: ما أُنجز وما التالي.' },
    learned: { en: '[placeholder] What this project taught you.', ar: '[نموذجي] ما علّمك هذا المشروع.' },
    liveUrl: '',
    codeUrl: '',
  },
];

// ─────────────────────────────  UI TEXT  ─────────────────────────────
// Labels for buttons, headings and navigation.

export const ui = {
  nav: {
    work: { en: 'Work', ar: 'الأعمال' },
    about: { en: 'About', ar: 'نبذة' },
    experience: { en: 'Experience', ar: 'الخبرة' },
    skills: { en: 'Skills', ar: 'المهارات' },
    contact: { en: 'Contact', ar: 'تواصل' },
  },
  skip: { en: 'Skip to content', ar: 'تخطَّ إلى المحتوى' },
  menu: { en: 'Menu', ar: 'القائمة' },
  mainNav: { en: 'Main', ar: 'التنقل الرئيسي' },
  home: { en: 'home', ar: 'الصفحة الرئيسية' },
  theme: { en: 'Toggle dark mode', ar: 'تبديل الوضع الداكن' },
  langSwitch: { en: 'العربية', ar: 'English' }, // label shows the OTHER language
  viewWork: { en: 'View work', ar: 'شاهد الأعمال' },
  downloadCv: { en: 'Download CV', ar: 'تحميل السيرة الذاتية' },
  contactMe: { en: 'Contact me', ar: 'تواصل معي' }, // hero's second button while no CV is set
  workTitle: { en: 'Selected work', ar: 'أعمال مختارة' },
  filters: { all: { en: 'All', ar: 'الكل' }, Branding: { en: 'Branding', ar: 'هوية' }, Social: { en: 'Social', ar: 'سوشيال ميديا' }, Web: { en: 'Web', ar: 'ويب' }, Print: { en: 'Print', ar: 'طباعة' } },
  filterLabel: { en: 'Filter projects by category', ar: 'تصفية المشاريع حسب الفئة' },
  shown: { en: 'Projects shown: {n}', ar: 'عدد المشاريع المعروضة: {n}' },
  inProgress: { en: 'In progress', ar: 'قيد التنفيذ' },
  aboutTitle: { en: 'About', ar: 'نبذة عني' },
  lookingFor: { en: 'Looking for', ar: 'أبحث عن' },
  kinds: {
    work: { en: 'Work', ar: 'عمل' },
    training: { en: 'Course', ar: 'دورة' },
    edu: { en: 'Education', ar: 'تعليم' },
  },
  experienceTitle: { en: 'Experience & education', ar: 'الخبرة والتعليم' },
  skillsTitle: { en: 'Skills & tools', ar: 'المهارات والأدوات' },
  design: { en: 'Design', ar: 'التصميم' },
  development: { en: 'Development', ar: 'التطوير' },
  languagesTitle: { en: 'Languages', ar: 'اللغات' },
  contactTitle: { en: "Let's work together", ar: 'لنعمل معاً' },
  contactLine: { en: 'Have a brand, a poster or a website in mind? Let’s talk.', ar: 'لديك علامة تجارية أو بوستر أو موقع في بالك؟ لنتحدث.' },
  // Shown instead of the form while neither `formEndpoint` nor `links.email` is set:
  noFormLine: { en: 'The quickest way to reach me right now is LinkedIn.', ar: 'أسرع طريقة للتواصل معي حالياً هي لينكدإن.' },
  messageLinkedIn: { en: 'Message me on LinkedIn', ar: 'راسلني على لينكدإن' },
  copyEmail: { en: 'Copy email', ar: 'انسخ البريد' },
  copied: { en: 'Copied!', ar: 'تم النسخ!' },
  sendEmail: { en: 'Send email', ar: 'أرسل بريداً' },
  form: {
    name: { en: 'Name', ar: 'الاسم' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    message: { en: 'Message', ar: 'الرسالة' },
    send: { en: 'Send message', ar: 'إرسال الرسالة' },
    sending: { en: 'Sending…', ar: 'جارٍ الإرسال…' },
    ok: { en: 'Thanks! Your message was sent.', ar: 'شكراً! تم إرسال رسالتك.' },
    fail: { en: 'Something went wrong. Please email me directly.', ar: 'حدث خطأ. يرجى مراسلتي مباشرة.' },
  },
  footerBuilt: { en: 'Built & designed by Mohanad', ar: 'تصميم وبرمجة مهنّد' },
  cs: {
    role: { en: 'Role', ar: 'الدور' },
    tools: { en: 'Tools', ar: 'الأدوات' },
    timeline: { en: 'Timeline', ar: 'المدة' },
    outcome: { en: 'Outcome', ar: 'الأثر' },
    problem: { en: 'The problem', ar: 'المشكلة' },
    process: { en: 'Process', ar: 'العملية' },
    final: { en: 'Final work', ar: 'العمل النهائي' },
    result: { en: 'Result', ar: 'النتيجة' },
    learned: { en: 'What I learned', ar: 'ما تعلمته' },
    next: { en: 'Next project', ar: 'المشروع التالي' },
    live: { en: 'Live site', ar: 'الموقع المباشر' },
    code: { en: 'Code', ar: 'الكود' },
    back: { en: 'All work', ar: 'كل الأعمال' },
  },
  notFound: { title: { en: 'Page not found', ar: 'الصفحة غير موجودة' }, back: { en: 'Back home', ar: 'العودة للرئيسية' } },
};

// ─────────────────────────────  SEO  ─────────────────────────────

export const seo = {
  title: { en: 'Mohanad Soleman — Graphic Designer & Junior Web Developer', ar: 'مهنّد سليمان — مصمم جرافيك ومطور ويب' },
  description: {
    en: 'Portfolio of Mohanad Soleman, a graphic designer in Giza, Egypt who builds for the web: brand identities, visuals and websites.',
    ar: 'بورتفوليو مهنّد سليمان، مصمم جرافيك من الجيزة بمصر يبني للويب: هويات بصرية وتصاميم ومواقع.',
  },
  ogImage: '/og-image.png',
};
