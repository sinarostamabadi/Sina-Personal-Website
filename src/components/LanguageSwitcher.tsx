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
        className={`lang-switch-box btn-ghost ${compact ? "is-compact" : ""}`}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={t.lang.label}
        onClick={() => setOpen((value) => !value)}
      >
        <Flag locale={locale} className="lang-switch-flag" />
        <span className="tracking-wide">{localeMeta[locale].nativeName}</span>
        <svg
          className={`lang-switch-chevron ${open ? "is-open" : ""}`}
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
          className="lang-switch-menu"
        >
          {locales.map((code) => {
            const active = locale === code;

            return (
              <li key={code} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={`lang-switch-option ${active ? "is-active" : ""}`}
                  onClick={() => {
                    setLocale(code);
                    setOpen(false);
                  }}
                >
                  <Flag locale={code} className="lang-switch-flag" />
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
