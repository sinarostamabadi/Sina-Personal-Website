"use client";

import Image from "next/image";
import { focusTags, profile } from "@/data/content";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ResumeIcon } from "./ResumeIcon";
import { TechTag } from "./TechIcon";

export function Hero() {
  const { t } = useLanguage();

  const quickLinks = [
    { label: t.hero.email, value: profile.email, href: profile.emailHref },
    { label: t.hero.phone, value: profile.phone, href: profile.phoneHref },
    {
      label: t.hero.linkedin,
      value: "Sina Rostamabadi",
      href: profile.linkedin,
    },
    {
      label: t.hero.basedIn,
      value: t.hero.basedInValue,
      href: "#contact",
    },
  ];

  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden text-white"
      aria-label={t.hero.ariaLabel}
    >
      <div className="absolute inset-0 hero-mesh" />

      <div className="section-pad relative z-10 flex min-h-[100svh] flex-col justify-center pb-16 pt-32 md:pt-28">
        <div className="container-wide">
          <div className="grid items-center gap-10 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-14 xl:gap-16">
            <div
              className="hero-rise mx-auto w-[168px] sm:w-[190px] lg:mx-0 lg:w-[220px]"
              style={{ animationDelay: "0.05s" }}
            >
              <div className="photo-ring">
                <div className="photo-ring-inner aspect-square">
                  <Image
                    src="/sina.jpg"
                    alt={profile.name}
                    width={440}
                    height={440}
                    priority
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              </div>
            </div>

            <div className="min-w-0 text-center lg:text-start">
              <p
                className="hero-rise mb-4 font-mono text-[0.72rem] tracking-[0.18em] text-sky uppercase"
                style={{ animationDelay: "0.1s" }}
              >
                {t.profile.role} · {t.profile.location}
              </p>

              <h1
                className="font-display hero-rise text-[clamp(2.6rem,7vw,5.4rem)] font-bold leading-[0.95] tracking-[-0.035em]"
                style={{ animationDelay: "0.16s" }}
              >
                {profile.name}
              </h1>

              <p
                className="hero-rise mx-auto mt-5 max-w-2xl text-[clamp(1rem,2vw,1.2rem)] leading-relaxed text-slate-200 lg:mx-0"
                style={{ animationDelay: "0.24s" }}
              >
                {t.profile.headline}{" "}
                <span className="font-semibold text-accent-bright">
                  {profile.stackLine}
                </span>{" "}
                {t.profile.heroSupport}
              </p>

              <div
                className="hero-rise mt-6 flex flex-wrap justify-center gap-2 lg:justify-start"
                style={{ animationDelay: "0.3s" }}
              >
                {focusTags.map((tag) => (
                  <TechTag
                    key={tag}
                    label={tag}
                    tone="dark"
                    iconClassName="h-3.5 w-3.5"
                    className="px-3 py-1.5 text-[0.75rem] font-bold"
                  />
                ))}
              </div>

              <div
                className="hero-rise btn-row mt-9"
                style={{ animationDelay: "0.38s" }}
              >
                <a href="#work" className="btn-primary btn-row-primary">
                  {t.hero.viewWork}
                  <span className="btn-arrow" aria-hidden>
                    →
                  </span>
                </a>
                <a
                  href={profile.resumeHref}
                  download={profile.resumeFileName}
                  className="btn-ghost"
                >
                  <ResumeIcon />
                  {t.hero.downloadResume}
                </a>
                <a href="#contact" className="btn-ghost">
                  {t.hero.getInTouch}
                </a>
              </div>
            </div>
          </div>

          <div
            className="hero-rise mt-14 grid overflow-hidden rounded-2xl border border-white/15 bg-white/5 sm:grid-cols-2 lg:grid-cols-4"
            style={{ animationDelay: "0.46s" }}
          >
            {quickLinks.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="border-b border-white/10 px-5 py-4 transition-colors hover:bg-white/10 sm:border-e sm:odd:border-e lg:border-b-0 last:lg:border-e-0"
              >
                <span className="mb-1 block font-mono text-[0.65rem] font-extrabold tracking-[0.14em] text-accent-bright uppercase">
                  {item.label}
                </span>
                <span className="block truncate text-sm font-semibold text-slate-200">
                  {item.value}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
