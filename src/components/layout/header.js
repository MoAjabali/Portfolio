"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu as MenuIcon, X } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const copy = {
  en: {
    nav: [
      { label: "Work", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Expertise", href: "#skills" },
      { label: "Journey", href: "#education" },
      { label: "Contact", href: "#contact" },
    ],
    role: "Full-Stack Developer",
    switchLabel: "العربية",
    switchShort: "ع",
    switchAria: "Switch to Arabic",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    menuTitle: "Navigate",
    cta: "Start a project",
    homeAria: "Mohammed Aljablai — home",
    menuId: "mobile-navigation",
  },
  ar: {
    nav: [
      { label: "أعمالي", href: "#projects" },
      { label: "من أنا", href: "#about" },
      { label: "خبراتي", href: "#skills" },
      { label: "مسيرتي", href: "#education" },
      { label: "تواصل", href: "#contact" },
    ],
    role: "مطوّر ويب متكامل",
    switchLabel: "English",
    switchShort: "EN",
    switchAria: "التبديل إلى الإنجليزية",
    menuOpen: "فتح القائمة",
    menuClose: "إغلاق القائمة",
    menuTitle: "التنقل",
    cta: "ابدأ مشروعًا",
    homeAria: "محمد الجبلي — الصفحة الرئيسية",
    menuId: "mobile-navigation",
  },
};

export function Header() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const t = copy[language];

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isOpen]);

  const toggleLanguage = () => {
    setIsOpen(false);
    setLanguage(language === "en" ? "ar" : "en");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="shell flex h-[4.5rem] items-center justify-between gap-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-3"
          aria-label={t.homeAria}
          onClick={() => setIsOpen(false)}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden bg-ink"
          >
            <Image
              src="/logo.svg"
              alt=""
              width={18}
              height={18}
              unoptimized
              priority
              className="h-[1.1rem] w-[1.1rem] [filter:brightness(0)_invert(1)]"
            />
          </span>
          <span className="min-w-0 leading-none">
            <span className="block truncate font-display text-[1.2rem] leading-none text-ink sm:text-[1.55rem]">
              {language === "en" ? "Mohammed Aljablai" : "محمد الجبلي"}
            </span>
            <span className="mt-1.5 hidden font-mono text-[9px] uppercase tracking-[0.14em] text-muted sm:block">
              {t.role}
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={language === "en" ? "Primary navigation" : "التنقل الرئيسي"}
        >
          {t.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-2 text-sm font-medium text-ink/70 underline-offset-8 transition-colors hover:text-ink hover:underline hover:decoration-accent-strong hover:decoration-2"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t.switchAria}
            className="inline-flex h-11 min-w-11 items-center justify-center border border-rule-strong px-2.5 font-mono text-[10px] font-medium uppercase tracking-[0.08em] text-ink transition-colors hover:bg-ink hover:text-paper sm:px-3 sm:text-[11px]"
          >
            <span className="sm:hidden">{t.switchShort}</span>
            <span className="hidden sm:inline">{t.switchLabel}</span>
          </button>

          <a
            href="#contact"
            className="btn-primary hidden !min-h-11 !px-4 !py-2.5 lg:inline-flex"
          >
            {t.cta}
            <ArrowUpRight className="icon-flip-rtl h-4 w-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls={t.menuId}
            aria-label={isOpen ? t.menuClose : t.menuOpen}
            className="inline-flex h-11 w-11 items-center justify-center border border-rule-strong text-ink transition-colors hover:bg-ink hover:text-paper lg:hidden"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <MenuIcon className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div
          id={t.menuId}
          className="mobile-nav-panel border-t border-rule bg-paper lg:hidden"
        >
          <nav className="shell py-5" aria-label={t.menuTitle}>
            <p className="eyebrow mb-3">{t.menuTitle}</p>
            <ul>
              {t.nav.map((item) => (
                <li key={item.href} className="border-b border-rule last:border-b-0">
                  <a
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex min-h-14 items-center justify-between gap-4 py-4 font-display text-[1.75rem] leading-none text-ink transition-colors hover:text-accent-strong"
                  >
                    {item.label}
                    <ArrowUpRight
                      className="icon-flip-rtl h-5 w-5 text-accent-strong"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="btn-primary mt-5 w-full"
            >
              {t.cta}
              <ArrowUpRight className="icon-flip-rtl h-4 w-4" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
