"use client";

import Image from "next/image";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const copy = {
  en: {
    tagline:
      "Full-stack developer in Sana'a, building reliable web products for teams anywhere.",
    index: "Index",
    elsewhere: "Elsewhere",
    contact: "Contact",
    backToTop: "Back to top",
    rights: "All rights reserved.",
    built: "Designed & built by Mohammed Aljablai · Deployed via GitHub Actions.",
    nav: [
      { label: "Work", href: "#projects" },
      { label: "About", href: "#about" },
      { label: "Expertise", href: "#skills" },
      { label: "Journey", href: "#education" },
      { label: "Contact", href: "#contact" },
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/MoAjabali" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/moajabali/" },
      { label: "X / Twitter", href: "https://x.com/MoAjabali" },
      { label: "Facebook", href: "https://www.facebook.com/MoAjabali" },
    ],
  },
  ar: {
    tagline:
      "مطوّر ويب متكامل من صنعاء، أبني منتجات ويب موثوقة لفرق العمل في أي مكان.",
    index: "الفهرس",
    elsewhere: "روابط أخرى",
    contact: "تواصل",
    backToTop: "العودة إلى الأعلى",
    rights: "جميع الحقوق محفوظة.",
    built: "تصميم وتطوير محمد الجبلي · نشر آلي عبر GitHub Actions.",
    nav: [
      { label: "أعمالي", href: "#projects" },
      { label: "من أنا", href: "#about" },
      { label: "خبراتي", href: "#skills" },
      { label: "مسيرتي", href: "#education" },
      { label: "تواصل", href: "#contact" },
    ],
    socials: [
      { label: "GitHub", href: "https://github.com/MoAjabali" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/moajabali/" },
      { label: "X / Twitter", href: "https://x.com/MoAjabali" },
      { label: "Facebook", href: "https://www.facebook.com/MoAjabali" },
    ],
  },
};

export function Footer() {
  const { language } = useLanguage();
  const t = copy[language];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="on-ink border-t border-paper/10 bg-[#11100e] text-paper">
      <div className="shell py-14 md:py-16">
        <div className="grid gap-10 border-b border-paper/10 pb-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden bg-paper"
              >
                <Image
                  src="/logo.svg"
                  alt=""
                  width={18}
                  height={18}
                  unoptimized
                  className="h-[1.1rem] w-[1.1rem] [filter:brightness(0)]"
                />
              </span>
              <span className="font-display text-2xl leading-none text-paper">
                {language === "en" ? "Mohammed Aljablai" : "محمد الجبلي"}
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65">
              {t.tagline}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
              {t.index}
            </p>
            <ul className="mt-4 space-y-2.5">
              {t.nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-paper/75 transition-colors hover:text-accent-bright"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
              {t.elsewhere}
            </p>
            <ul className="mt-4 space-y-2.5">
              {t.socials.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-sm text-paper/75 transition-colors hover:text-accent-bright"
                  >
                    {item.label}
                    <ArrowUpRight
                      className="icon-flip-rtl h-3.5 w-3.5 opacity-60 transition-opacity group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
              {t.contact}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-paper/75">
              <li>
                <a
                  href="mailto:Mohammed.Aljablai@gmail.com"
                  dir="ltr"
                  className="break-all transition-colors hover:text-accent-bright"
                >
                  Mohammed.Aljablai@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+967770201264"
                  dir="ltr"
                  className="inline-block transition-colors hover:text-accent-bright"
                >
                  +967 770 201 264
                </a>
              </li>
              <li className="text-paper/55">
                {language === "en" ? "Sana'a, Yemen" : "صنعاء، اليمن"}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 font-mono text-[10px] uppercase tracking-[0.1em] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} {language === "en" ? "Mohammed Aljablai" : "محمد الجبلي"}.{" "}
            {t.rights}
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="normal-case tracking-normal">{t.built}</span>
            <a
              href="#hero"
              className="inline-flex min-h-10 items-center gap-1.5 text-paper/70 transition-colors hover:text-accent-bright"
            >
              {t.backToTop}
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
