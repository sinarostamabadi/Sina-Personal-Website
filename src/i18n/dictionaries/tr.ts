import type { Dictionary } from "../types";

export const tr: Dictionary = {
  nav: {
    work: "Projeler",
    experience: "Deneyim",
    skills: "Yetkinlikler",
    about: "Hakkımda",
    contact: "İletişim",
    resume: "Özgeçmiş",
  },
  profile: {
    role: "Full Stack Geliştirici",
    location: "Karaj, İran · Uzaktan uygun",
    headline: "Üretim sistemleri, uçtan uca.",
    heroSupport: "— güçlü TypeScript, temiz API’ler, üretime hazır teslimat.",
    summary:
      "3+ yıllık deneyime sahip Full Stack Geliştirici; web ve mobil ürünleri REST API’lerden kimlik doğrulama ve SQL modellerine, cilalı admin panellerine ve gerçek zamanlı panolara kadar teslim eder.",
    focus:
      "React, Next.js ve NestJS alanında, güçlü TypeScript temelleriyle uzmanım. Temiz mimari, sürdürülebilir kod ve üretimde ayakta kalan teslimat.",
  },
  hero: {
    ariaLabel: "Tanıtım",
    viewWork: "Seçili projelere bak",
    downloadResume: "Özgeçmişi indir",
    getInTouch: "İletişime geç",
    email: "E-posta",
    phone: "Telefon",
    linkedin: "LinkedIn",
    basedIn: "Konum",
    basedInValue: "Karaj · Uzaktan uygun",
  },
  work: {
    eyebrow: "Seçili projeler",
    title: "Canlıya alınan platformlar",
    intro:
      "Full-stack üretim sistemleri — muhasebe, ödemeler, POS ve kurumsal iş akışı — API sözleşmelerinden arayüze ve mobile kadar.",
    live: "Canlı",
    private: "Özel",
    privateNote: "Kurumsal sistem · özel kurulum",
  },
  projects: [
    {
      id: "01",
      category: "Muhasebe ve Ödemeler",
      title: "Fintechsoft Accounting",
      subtitle: "Çok kiracılı Muhasebe SaaS",
      url: "https://muhasebetest.fintechsoft.com",
      urlLabel: "muhasebetest.fintechsoft.com",
      description:
        "Faturalar, işlemler, banka hesapları, iş ortakları, çoklu para birimi, vergi, çalışanlar ve bordro için çok kiracılı muhasebe — çalışma alanları, ayrıntılı roller ve tam iki dilli EN / TR desteğiyle.",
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
      category: "Muhasebe ve Ödemeler",
      title: "POSTaxi",
      subtitle: "Taksi Filoları için Ödeme Platformu",
      url: "https://panel.pos.taxi",
      urlLabel: "panel.pos.taxi",
      description:
        "POS terminalleri, sürücüler, istasyonlar ve entegratörler için admin paneli ve mobil uygulamalar — komisyonlar, ödemeler, hakediş ödemeleri, mutabakatlar; ayrıca işlem, aktivite ve risk raporları.",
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
      category: "Muhasebe ve Ödemeler",
      title: "POSPazar",
      subtitle: "POS ve Ödeme Yönetimi",
      url: "https://panel.pospazar.net",
      urlLabel: "panel.pospazar.net",
      description:
        "PSP’ler, entegratörler ve alt entegratörler için çok taraflı ödeme operasyonları: terminal yaşam döngüsü, ödeme onayları, banka ödemeleri, e-fatura ve veri değişikliği onay iş akışları.",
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
      category: "İş Akışı Platformu",
      title: "Serbest Bölge Araç Gümrükleme",
      subtitle: "Yapılandırılabilir çok aşamalı süreç motoru",
      url: null,
      urlLabel: null,
      description:
        "Paralel aşamalar, uzman iş yükü dengeleme, süreç ödemeleri ve gerçek zamanlı oturum varlığı — kurumsal gümrükleme iş akışı için web cartable ve React Native mobil uygulama.",
      tags: ["React", "SignalR", "dnd-kit", "Ant Design", "React Native"],
      accent: "#3B82F6",
    },
  ],
  experience: {
    eyebrow: "Deneyim",
    title: "Roller ve teslimat",
    intro:
      "Serbest çalışma, ürün ekipleri ve kurumsal sistemler — üretimde ayakta kalan UI ve full-stack özellikler.",
    rndLabel: "Ar-Ge",
    conceptWork: "Konsept çalışma",
  },
  jobs: [
    {
      role: "Full Stack Geliştirici",
      company: "Upwork",
      period: "1 yıl",
      points: [
        "Üretim ürünlerini uçtan uca teslim ettim — muhasebe, POS / ödemeler ve çok aşamalı iş akışları; API sözleşmelerinden arayüze kadar.",
        "Ürünler arasında yeniden kullanılan ortak feature-based mimari tasarladım (React + TypeScript, TanStack Query, Zustand, Ant Design).",
        "PSP / banka entegrasyonları, komisyonlar, ödemeler ve e-fatura modülleri geliştirdim; güvenli JWT + OTP kimlik doğrulama ve claim tabanlı RBAC ile.",
        "SignalR gerçek zamanlı özellikler uyguladım ve entegratörler ile sürücüler için React Native (Expo) uygulamaları teslim ettim.",
      ],
    },
    {
      role: "Front-End Geliştirici",
      company: "Tejarat Pardazan Electronic",
      period: "Sözleşmeli",
      points: [
        "Serbest Bölge Araç Gümrükleme sisteminin ön yüzünü geliştirdim — yapılandırılabilir çok aşamalı kurumsal iş akışı platformu.",
        "Paralel süreç aşamaları, uzman iş yükü dengeleme, süreç ödemeleri ve oturum varlığı için web cartable arayüzünü oluşturdum.",
        "Operatörler için üretim kalitesinde bir gümrükleme deneyimi sunmak üzere React, TypeScript, Ant Design, SignalR ve dnd-kit kullandım.",
        "Saha ve operasyonel kullanım için React Native (Expo) mobil tamamlayıcı üzerinde işbirliği yaptım.",
      ],
    },
    {
      role: "Front-End Geliştirici",
      company: "FutureWaves · Londra, Uzaktan",
      period: "2023 — Günümüz",
      points: [
        "Uluslararası bir ekip için SSR / SSG, TypeScript ve bileşen odaklı mimariyle üretim React / Next.js uygulamaları geliştirdim.",
        "Agile teslimatta state / data katmanlarını (Redux Toolkit, React Query) ve MUI, Styled Components ile SASS tabanlı yeniden kullanılabilir UI kitlerini sahiplendim.",
      ],
    },
  ],
  rnd: {
    title: "Yapay zeka destekli CRM konsepti",
    detail:
      "Satış ve müşteri operasyonları için yapay zeka destekli bir CRM’in ürün ve sistem mimarisi.",
  },
  skills: {
    eyebrow: "Yetkinlikler",
    title: "UI’dan API’ye bir TypeScript yığını",
    intro:
      "Muhasebe, POS ve mobil ürünlerde kullanılan aynı üretim yığını — frontend’den API’ye.",
    levels: {
      Expert: "Uzman",
      Advanced: "İleri",
    },
    groups: [
      {
        title: "Diller",
        items: ["TypeScript", "JavaScript", "SQL", "HTML / CSS"],
      },
      {
        title: "Frontend",
        items: ["React", "Next.js", "Vite", "SSR / SSG", "Bileşen mimarisi"],
      },
      {
        title: "Backend",
        items: ["NestJS", "Node.js", "Express", "REST APIs", "DTO Doğrulama"],
      },
      {
        title: "Veri",
        items: ["SQL", "Prisma", "TypeORM", "Sequelize", "Çok kiracılı modeller"],
      },
      {
        title: "Mobil",
        items: ["React Native", "Expo", "Entegratör uygulamaları", "Sürücü uygulamaları"],
      },
      {
        title: "UI sistemleri",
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
        title: "State ve formlar",
        items: ["TanStack Query", "Zustand", "Redux Toolkit", "React Hook Form"],
      },
      {
        title: "Güvenlik",
        items: [
          "JWT / OTP Kimlik Doğrulama",
          "Claim tabanlı RBAC",
          "DTO Doğrulama",
          "Güvenli API sözleşmeleri",
        ],
      },
      {
        title: "Ürün özellikleri",
        items: [
          "SignalR gerçek zamanlı",
          "i18n EN / TR",
          "RTL / Jalali",
          "Recharts",
          "ExcelJS",
          "PSP / banka entegrasyonları",
          "E-fatura",
        ],
      },
      {
        title: "Araçlar ve teslimat",
        items: [
          "Git",
          "GitHub",
          "Chrome DevTools",
          "Agile",
          "Feature-based mimari",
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
    eyebrow: "Hakkımda",
    title: "Temiz mimari. Sürdürülebilir teslimat.",
  },
  highlights: [
    {
      label: "Tek TypeScript yığını",
      detail: "React · Next · Nest — frontend’den API’ye",
    },
    {
      label: "Web + Mobil",
      detail: "Admin panelleri ve Expo uygulamaları",
    },
    {
      label: "Canlı ürünler",
      detail: "Muhasebe ve POS platformları teslim edildi",
    },
  ],
  education: {
    degree: "Yüksek Lisans Yazılım Mühendisliği",
    note: "Lisansüstü derece",
    language: "İngilizce — Profesyonel",
  },
  contact: {
    eyebrow: "İletişim",
    title: "Bir sonraki ürünü birlikte geliştirelim.",
    intro:
      "Uzaktan roller ve ciddi freelance işbirliklerine açığım — React, Next.js, NestJS ve mobil.",
    connect: "Bağlan →",
    sendEmail: "E-posta gönder",
    downloadResume: "Özgeçmişi indir",
    callWhatsapp: "Ara / WhatsApp",
    email: "E-posta",
    phone: "Telefon",
    linkedin: "LinkedIn",
  },
  footer: {
    backToTop: "Yukarı dön ↑",
  },
  lang: {
    label: "Dil",
    en: "İngilizce",
    fa: "Farsça",
    tr: "Türkçe",
  },
};
