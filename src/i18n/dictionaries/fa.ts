import type { Dictionary } from "../types";

export const fa: Dictionary = {
  nav: {
    work: "نمونه کارها",
    experience: "سوابق",
    skills: "مهارت‌ها",
    about: "درباره من",
    contact: "تماس",
    resume: "رزومه",
  },
  profile: {
    role: "توسعه‌دهنده فول‌استک",
    location: "کرج، ایران · امکان دورکاری",
    headline: "سیستم‌های پروداکشن، از ابتدا تا انتها.",
    heroSupport: "— تایپ‌اسکریپت قوی، APIهای تمیز و تحویل آمادهٔ پروداکشن.",
    summary:
      "توسعه‌دهنده فول‌استک با بیش از ۳ سال تجربه در ساخت محصولات وب و موبایل — از REST API، احراز هویت و مدل‌های SQL تا پنل‌های ادمین حرفه‌ای و داشبوردهای بلادرنگ.",
    focus:
      "تخصص من در React، Next.js و NestJS با پایه‌ای قوی در TypeScript است. معماری تمیز، کد قابل‌نگهداری و تحویلی که در پروداکشن پایدار می‌ماند.",
  },
  hero: {
    ariaLabel: "معرفی",
    viewWork: "مشاهده نمونه کارها",
    downloadResume: "دانلود رزومه",
    getInTouch: "ارتباط با من",
    email: "ایمیل",
    phone: "تلفن",
    linkedin: "لینکدین",
    basedIn: "محل سکونت",
    basedInValue: "کرج · امکان دورکاری",
  },
  work: {
    eyebrow: "پروژه‌های منتخب",
    title: "پلتفرم‌های زندهٔ تحویل‌شده",
    intro:
      "سیستم‌های فول‌استک پروداکشن — حسابداری، پرداخت، POS و گردش‌کار سازمانی — از قراردادهای API تا رابط کاربری و موبایل.",
    live: "آنلاین",
    private: "خصوصی",
    privateNote: "سیستم سازمانی · استقرار خصوصی",
  },
  projects: [
    {
      id: "01",
      category: "حسابداری و پرداخت",
      title: "Fintechsoft Accounting",
      subtitle: "سامانه حسابداری چندمستأجری SaaS",
      url: "https://muhasebetest.fintechsoft.com",
      urlLabel: "muhasebetest.fintechsoft.com",
      description:
        "حسابداری چندمستأجری برای فاکتور، تراکنش، حساب بانکی، شرکا، چندارزی، مالیات، کارکنان و حقوق و دستمزد — همراه با فضای کاری، نقش‌های دقیق و پشتیبانی کامل دوزبانه انگلیسی / ترکی.",
      tags: [
        "React",
        "TypeScript",
        "TanStack Query",
        "Zustand",
        "Ant Design",
        "RBAC",
        "i18next",
        "Recharts",
      ],
      accent: "#1D4ED8",
    },
    {
      id: "02",
      category: "حسابداری و پرداخت",
      title: "POSTaxi",
      subtitle: "پلتفرم پرداخت برای ناوگان تاکسی",
      url: "https://panel.pos.taxi",
      urlLabel: "panel.pos.taxi",
      description:
        "پنل ادمین و اپلیکیشن‌های موبایل برای ترمینال‌های POS، رانندگان، ایستگاه‌ها و اینتگریتورها — کمیسیون، پرداخت، تسویه، مغایرت‌گیری، به‌همراه گزارش‌های تراکنش، فعالیت و ریسک.",
      tags: [
        "React",
        "TypeScript",
        "JWT / OTP",
        "TanStack Query",
        "ExcelJS",
        "React Native",
      ],
      accent: "#2563EB",
    },
    {
      id: "03",
      category: "حسابداری و پرداخت",
      title: "POSPazar",
      subtitle: "مدیریت POS و پرداخت‌ها",
      url: "https://panel.pospazar.net",
      urlLabel: "panel.pospazar.net",
      description:
        "عملیات پرداخت چندطرفه برای PSPها، اینتگریتورها و ساب‌اینتگریتورها: چرخه عمر ترمینال، تأیید پرداخت، تسویه بانکی، صدور فاکتور الکترونیک و گردش‌کار تأیید تغییر داده.",
      tags: [
        "React",
        "TypeScript",
        "PSP Integrations",
        "E-Invoicing",
        "Zustand",
        "React Native",
      ],
      accent: "#1E3A8A",
    },
    {
      id: "04",
      category: "پلتفرم گردش‌کار",
      title: "ترخیص خودرو منطقه آزاد",
      subtitle: "موتور فرایند چندمرحله‌ای قابل‌پیکربندی",
      url: null,
      urlLabel: null,
      description:
        "مراحل موازی، توزیع بار کارشناسان، پرداخت‌های فرایندی و حضور بلادرنگ نشست — کارتابل وب به‌همراه اپلیکیشن React Native برای گردش‌کار سازمانی ترخیص.",
      tags: ["React", "SignalR", "dnd-kit", "Ant Design", "React Native"],
      accent: "#3B82F6",
    },
  ],
  experience: {
    eyebrow: "سوابق شغلی",
    title: "نقش‌ها و تحویل پروژه",
    intro:
      "فریلنس، تیم‌های محصول و سیستم‌های سازمانی — تحویل UI و قابلیت‌های فول‌استک پایدار در پروداکشن.",
    rndLabel: "تحقیق و توسعه",
    conceptWork: "کار مفهومی",
  },
  jobs: [
    {
      role: "توسعه‌دهنده فول‌استک",
      company: "Upwork",
      period: "۱ سال",
      points: [
        "تحویل محصولات پروداکشن از ابتدا تا انتها — حسابداری، POS / پرداخت و گردش‌کارهای چندمرحله‌ای، از قرارداد API تا رابط کاربری.",
        "طراحی معماری مشترک مبتنی بر فیچر (React + TypeScript، TanStack Query، Zustand، Ant Design) قابل استفاده مجدد در چند محصول.",
        "پیاده‌سازی ماژول‌های یکپارچه‌سازی PSP / بانک، کمیسیون، تسویه و فاکتور الکترونیک، با احراز هویت امن JWT + OTP و RBAC مبتنی بر claim.",
        "پیاده‌سازی قابلیت‌های بلادرنگ با SignalR و تحویل اپلیکیشن‌های React Native (Expo) برای اینتگریتورها و رانندگان.",
      ],
    },
    {
      role: "توسعه‌دهنده فرانت‌اند",
      company: "تجارت پردازان الکترونیک",
      period: "قراردادی",
      points: [
        "توسعه فرانت‌اند سامانه ترخیص خودرو منطقه آزاد — پلتفرم گردش‌کار سازمانی چندمرحله‌ای و قابل‌پیکربندی.",
        "ساخت رابط کارتابل وب برای مراحل موازی فرایند، توزیع بار کارشناسان، پرداخت‌های فرایندی و حضور نشست.",
        "کار با React، TypeScript، Ant Design، SignalR و dnd-kit برای ارائه تجربه پروداکشن ترخیص به اپراتورها.",
        "همکاری در توسعه اپلیکیشن همراه React Native (Expo) برای استفاده میدانی و عملیاتی.",
      ],
    },
    {
      role: "توسعه‌دهنده فرانت‌اند",
      company: "FutureWaves · لندن، دورکار",
      period: "۲۰۲۳ — اکنون",
      points: [
        "توسعه اپلیکیشن‌های پروداکشن React / Next.js برای تیم بین‌المللی با SSR / SSG، TypeScript و معماری مبتنی بر کامپوننت.",
        "مالکیت لایه state / data (Redux Toolkit، React Query) و کیت‌های UI قابل استفاده مجدد با MUI، Styled Components و SASS در تحویل اجایل.",
      ],
    },
  ],
  rnd: {
    title: "مفهوم CRM مبتنی بر هوش مصنوعی",
    detail:
      "معماری محصول و سیستم برای CRM کمکی با هوش مصنوعی در فروش و عملیات مشتریان.",
  },
  skills: {
    eyebrow: "توانمندی‌ها",
    title: "استک TypeScript از UI تا API",
    intro:
      "همان استک پروداکشن استفاده‌شده در محصولات حسابداری، POS و موبایل — از فرانت‌اند تا API.",
    levels: {
      Expert: "خبره",
      Advanced: "پیشرفته",
    },
    groups: [
      {
        title: "زبان‌ها",
        items: ["TypeScript", "JavaScript", "SQL", "HTML / CSS"],
      },
      {
        title: "فرانت‌اند",
        items: ["React", "Next.js", "Vite", "SSR / SSG", "معماری کامپوننت"],
      },
      {
        title: "بک‌اند",
        items: ["NestJS", "Node.js", "Express", "REST APIs", "اعتبارسنجی DTO"],
      },
      {
        title: "داده",
        items: ["SQL", "Prisma", "TypeORM", "Sequelize", "مدل‌های چندمستأجری"],
      },
      {
        title: "موبایل",
        items: ["React Native", "Expo", "اپ اینتگریتور", "اپ راننده"],
      },
      {
        title: "سیستم‌های UI",
        items: [
          "Ant Design",
          "MUI",
          "Tailwind",
          "SASS",
          "Framer Motion",
          "Styled Components",
        ],
      },
      {
        title: "State و فرم‌ها",
        items: ["TanStack Query", "Zustand", "Redux Toolkit", "React Hook Form"],
      },
      {
        title: "امنیت",
        items: [
          "احراز هویت JWT / OTP",
          "RBAC مبتنی بر claim",
          "اعتبارسنجی DTO",
          "قراردادهای امن API",
        ],
      },
      {
        title: "قابلیت‌های محصول",
        items: [
          "بلادرنگ SignalR",
          "i18n انگلیسی / ترکی",
          "RTL / جلالی",
          "Recharts",
          "ExcelJS",
          "یکپارچه‌سازی PSP / بانک",
          "فاکتور الکترونیک",
        ],
      },
      {
        title: "ابزارها و تحویل",
        items: [
          "Git",
          "GitHub",
          "Chrome DevTools",
          "اجایل",
          "معماری مبتنی بر فیچر",
        ],
      },
    ],
  },
  coreSkills: [
    { name: "React", level: "Expert" },
    { name: "Next.js", level: "Expert" },
    { name: "NestJS", level: "Advanced" },
    { name: "TypeScript", level: "Advanced" },
    { name: "React Native", level: "Advanced" },
  ],
  about: {
    eyebrow: "درباره من",
    title: "معماری تمیز. تحویل قابل‌نگهداری.",
  },
  highlights: [
    {
      label: "یک استک TypeScript",
      detail: "React · Next · Nest — از فرانت‌اند تا API",
    },
    {
      label: "وب + موبایل",
      detail: "پنل‌های ادمین و اپ‌های Expo",
    },
    {
      label: "محصولات زنده",
      detail: "پلتفرم‌های حسابداری و POS تحویل‌شده",
    },
  ],
  education: {
    degree: "کارشناسی ارشد مهندسی نرم‌افزار",
    note: "مقطع تحصیلات تکمیلی",
    language: "انگلیسی — حرفه‌ای",
  },
  contact: {
    eyebrow: "تماس",
    title: "بیایید محصول بعدی را بسازیم.",
    intro:
      "آماده همکاری دورکار و پروژه‌های جدی فریلنس — React، Next.js، NestJS و موبایل.",
    connect: "ارتباط ←",
    sendEmail: "ارسال ایمیل",
    downloadResume: "دانلود رزومه",
    callWhatsapp: "تماس / واتساپ",
    email: "ایمیل",
    phone: "تلفن",
    linkedin: "لینکدین",
  },
  footer: {
    backToTop: "بازگشت به بالا ↑",
  },
  lang: {
    label: "زبان",
    en: "انگلیسی",
    fa: "فارسی",
    tr: "ترکی",
  },
};
