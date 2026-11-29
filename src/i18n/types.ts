export type Locale = "en" | "fa" | "tr";

export type ProjectCopy = {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  url: string | null;
  urlLabel: string | null;
  description: string;
  tags: string[];
  accent: string;
};

export type JobCopy = {
  role: string;
  company: string;
  period: string;
  points: string[];
};

export type Dictionary = {
  nav: {
    work: string;
    experience: string;
    skills: string;
    about: string;
    contact: string;
    resume: string;
  };
  profile: {
    role: string;
    location: string;
    headline: string;
    heroSupport: string;
    summary: string;
    focus: string;
  };
  hero: {
    ariaLabel: string;
    viewWork: string;
    downloadResume: string;
    getInTouch: string;
    email: string;
    phone: string;
    linkedin: string;
    basedIn: string;
    basedInValue: string;
  };
  work: {
    eyebrow: string;
    title: string;
    intro: string;
    live: string;
    private: string;
    privateNote: string;
  };
  projects: ProjectCopy[];
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
    rndLabel: string;
    conceptWork: string;
  };
  jobs: JobCopy[];
  rnd: {
    title: string;
    detail: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    levels: Record<"Expert" | "Advanced", string>;
    groups: { title: string; items: string[] }[];
  };
  coreSkills: { name: string; level: "Expert" | "Advanced" }[];
  about: {
    eyebrow: string;
    title: string;
  };
  highlights: { label: string; detail: string }[];
  education: {
    degree: string;
    note: string;
    language: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    connect: string;
    sendEmail: string;
    downloadResume: string;
    callWhatsapp: string;
    email: string;
    phone: string;
    linkedin: string;
  };
  footer: {
    backToTop: string;
  };
  lang: {
    label: string;
    en: string;
    fa: string;
    tr: string;
  };
};
