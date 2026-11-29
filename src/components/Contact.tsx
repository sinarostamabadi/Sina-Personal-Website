"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Reveal } from "./Reveal";
import { ResumeIcon } from "./ResumeIcon";

export function Contact() {
  const { t } = useLanguage();

  const links = [
    { label: t.contact.email, value: profile.email, href: profile.emailHref },
    { label: t.contact.phone, value: profile.phone, href: profile.phoneHref },
    {
      label: t.contact.linkedin,
      value: "Sina Rostamabadi",
      href: profile.linkedin,
    },
  ];

  return (
    <section id="contact" className="section-pad relative overflow-hidden py-24 md:py-32">
      <div className="absolute inset-0 hero-mesh" />

      <div className="container-wide relative z-10 text-white">
        <Reveal>
          <div className="mb-4 flex items-center gap-3">
            <span className="sec-num !bg-accent-bright !text-navy">05</span>
            <p className="eyebrow !text-sky">{t.contact.eyebrow}</p>
          </div>
          <h2 className="font-display max-w-[18ch] text-[clamp(2.2rem,5.5vw,4rem)] font-bold leading-[1.05] tracking-tight">
            {t.contact.title}
          </h2>
          <p className="mt-5 max-w-lg text-lg text-slate-300">{t.contact.intro}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 grid overflow-hidden rounded-2xl border border-white/15 bg-white/5 sm:grid-cols-3">
            {links.map((link) => (
              <motion.a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group border-b border-white/10 px-6 py-7 transition-colors hover:bg-white/10 sm:border-e sm:border-b-0 last:sm:border-e-0"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.25 }}
              >
                <p className="mb-2 font-mono text-[0.68rem] font-extrabold tracking-[0.14em] text-accent-bright uppercase">
                  {link.label}
                </p>
                <p className="text-lg font-bold tracking-tight break-all text-slate-100 group-hover:text-white">
                  {link.value}
                </p>
                <span className="mt-4 inline-block text-sm font-semibold text-slate-400 transition-all group-hover:translate-x-1 group-hover:text-sky rtl:group-hover:-translate-x-1">
                  {t.contact.connect}
                </span>
              </motion.a>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="btn-row mt-10">
            <a href={profile.emailHref} className="btn-primary btn-row-primary">
              {t.contact.sendEmail}
            </a>
            <a
              href={profile.resumeHref}
              download={profile.resumeFileName}
              className="btn-ghost"
            >
              <ResumeIcon />
              {t.contact.downloadResume}
            </a>
            <a href={profile.phoneHref} className="btn-ghost">
              {t.contact.callWhatsapp}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
