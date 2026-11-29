"use client";

import { useEffect, useId, useRef, useState } from "react";
import { locales, localeMeta } from "@/i18n/config";
import { useLanguage } from "@/i18n/LanguageProvider";
import type { Locale } from "@/i18n/types";

function Flag({ locale, className }: { locale: Locale; className?: string }) {
  if (locale === "en") {
    return (
      <svg className={className} viewBox="0 0 24 16" aria-hidden>
        <rect width="24" height="16" rx="1.5" fill="#012169" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#fff" strokeWidth="2.4" />
        <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.2" />
        <path d="M12 0v16M0 8h24" stroke="#fff" strokeWidth="4" />
        <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="2" />
      </svg>
    );
  }

  if (locale === "fa") {
    return (
      <svg className={className} viewBox="0 0 24 16" aria-hidden>
        <rect width="24" height="16" rx="1.5" fill="#fff" />
        <rect width="24" height="5.34" y="0" fill="#239F40" />
        <rect width="24" height="5.34" y="10.66" fill="#DA0000" />
      </svg>
    );
  }

  return (
    <svg className={className} viewBox="0 0 24 16" aria-hidden>
      <rect width="24" height="16" rx="1.5" fill="#E30A17" />
      <circle cx="10.4" cy="8" r="3.6" fill="#fff" />
      <circle cx="11.3" cy="8" r="2.85" fill="#E30A17" />
      <circle cx="13.35" cy="8" r="1.15" fill="#fff" />
    </svg>
  );
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div ref={rootRef} className="lang-switcher relative">
      <button
        type="button"
        className={`lang-switch-box inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/[0.06] font-bold text-white/90 transition-colors duration-200 hover:border-white/20 hover:bg-white/10 hover:text-sky ${
          compact ? "h-9 px-2.5 text-[0.74rem]" : "h-9 px-3 text-[0.8rem]"
        }`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t.lang.label}
        onClick={() => setOpen((value) => !value)}
      >
        <Flag
          locale={locale}
          className={`shrink-0 rounded-[2px] ${compact ? "h-2.5 w-[15px]" : "h-3 w-[17px]"}`}
        />
        <span className="tracking-wide">{localeMeta[locale].nativeName}</span>
        <svg
          className={`ms-0.5 h-3 w-3 shrink-0 opacity-60 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden
        >
          <path
            d="M2.5 4.25L6 7.75L9.5 4.25"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-label={t.lang.label}
          className="absolute end-0 z-50 mt-1.5 min-w-[9.75rem] overflow-hidden rounded-lg border border-white/12 bg-[#0b1220]/98 p-1 shadow-[0_16px_36px_rgba(0,0,0,0.4)] backdrop-blur-md"
        >
          {locales.map((code) => {
            const active = locale === code;

            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-2 text-start text-[0.8rem] font-bold transition-colors ${
                    active
                      ? "bg-accent text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-sky"
                  }`}
                  onClick={() => {
                    setLocale(code);
                    setOpen(false);
                  }}
                >
                  <Flag locale={code} className="h-3 w-[17px] shrink-0 rounded-[2px]" />
                  <span>{t.lang[code]}</span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
