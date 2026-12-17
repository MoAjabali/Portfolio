"use client";

import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const copy = {
  en: {
    railLeft: "Portfolio / 2026",
    railCenter: "Available for remote work",
    railRight: "Sana'a, Yemen · GMT+3",
    eyebrow: "Full-stack developer · React · Laravel · Node.js",
    titleBefore: "Web products,",
    titleAccent: "built end to end.",
    body: "I'm Mohammed Aljablai, a full-stack developer in Sana'a, Yemen. I turn ideas into fast, dependable applications — from database and API to the interface people actually use.",
    primaryCta: "See selected work",
    secondaryCta: "Start a project",
    badge: "Based in Sana'a",
    figure: "Fig. 01 — Mohammed Aljablai",
    location: "Sana'a, YE",
    facts: [
      { value: "16", label: "Projects built, from API to interface" },
      {
        value: "2023—2027",
        label: "B.Sc. Computer Science, in progress",
      },
      { value: "EN / AR", label: "Bilingual interfaces, RTL-ready" },
    ],
  },
  ar: {
    railLeft: "ملف الأعمال / 2026",
    railCenter: "متاح للعمل عن بُعد",
    railRight: "صنعاء، اليمن · GMT+3",
    eyebrow: "مطوّر ويب متكامل · React · Laravel · Node.js",
    titleBefore: "منتجات ويب،",
    titleAccent: "من الفكرة إلى الإطلاق.",
    body: "أنا محمد الجبلي، مطوّر ويب متكامل من صنعاء، اليمن. أحوّل الأفكار إلى تطبيقات سريعة وموثوقة، من قاعدة البيانات والـAPI إلى الواجهة التي يستخدمها الناس فعلًا.",
    primaryCta: "استعرض أعمالي",
    secondaryCta: "ابدأ مشروعًا",
    badge: "من صنعاء",
    figure: "شكل 01 — محمد الجبلي",
    location: "صنعاء، اليمن",
    facts: [
      { value: "16", label: "مشروعًا مبنيًا من الـAPI إلى الواجهة" },
      {
        value: "2023—2027",
        label: "بكالوريوس علوم الحاسوب، قيد الدراسة",
      },
      { value: "EN / AR", label: "واجهات ثنائية اللغة تدعم RTL" },
    ],
  },
};

export function HeroSection() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section id="hero" className="border-b border-rule bg-paper">
      <div className="shell">
        <div
          className="hero-rise flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-rule py-4 font-mono text-[10px] uppercase tracking-[0.12em] text-muted"
          style={{ "--rise-delay": "40ms" }}
        >
          <span>{t.railLeft}</span>
          <span className="order-3 flex w-full items-center gap-2 sm:order-none sm:w-auto">
            <span
              className="h-1.5 w-1.5 shrink-0 bg-accent-strong"
              aria-hidden="true"
            />
            {t.railCenter}
          </span>
          <span className="hidden md:inline">{t.railRight}</span>
        </div>

        <div className="grid grid-cols-1 items-end gap-12 pb-14 pt-10 lg:grid-cols-12 lg:gap-0 lg:pb-20 lg:pt-16">
          <div className="lg:col-span-7 lg:pe-10 xl:pe-20">
            <p
              className="hero-rise eyebrow"
              style={{ "--rise-delay": "80ms" }}
            >
              {t.eyebrow}
            </p>

            <h1
              className="hero-rise mt-6 font-display text-[clamp(3.05rem,7.1vw,6.6rem)] leading-[0.93] tracking-[-0.025em] text-ink"
              style={{ "--rise-delay": "140ms" }}
            >
              {t.titleBefore}{" "}
              <em className="italic text-accent-strong">{t.titleAccent}</em>
            </h1>

            <p
              className="hero-rise mt-7 max-w-[38rem] text-[1.05rem] leading-[1.7] text-muted sm:text-lg"
              style={{ "--rise-delay": "200ms" }}
            >
              {t.body}
            </p>

            <div
              className="hero-rise mt-9 flex flex-wrap items-center gap-x-6 gap-y-4"
              style={{ "--rise-delay": "260ms" }}
            >
              <a href="#projects" className="btn-primary">
                {t.primaryCta}
                <ArrowDownRight
                  className="icon-flip-rtl h-4 w-4"
                  aria-hidden="true"
                />
              </a>
              <a href="#contact" className="text-link">
                {t.secondaryCta}
                <ArrowUpRight
                  className="icon-flip-rtl h-4 w-4"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div
            className="hero-rise lg:col-span-5"
            style={{ "--rise-delay": "180ms" }}
          >
            <div className="relative mx-auto w-full max-w-[25rem] lg:me-0 lg:ms-auto lg:max-w-[28rem]">
              <span
                className="absolute -start-3 -top-3 h-14 w-14 border-s border-t border-ink/40"
                aria-hidden="true"
              />
              <span
                className="absolute -bottom-3 -end-3 h-14 w-14 border-b border-e border-ink/40"
                aria-hidden="true"
              />

              <figure className="relative border border-ink bg-paper p-3">
                <div className="portrait-plate relative aspect-[4/5] overflow-hidden bg-paper-deep">
                  <Image
                    src="/profile.png"
                    alt={
                      language === "en"
                        ? "Portrait of Mohammed Aljablai"
                        : "صورة محمد الجبلي"
                    }
                    fill
                    priority
                    sizes="(min-width: 1024px) 38vw, (min-width: 640px) 26rem, 100vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-3 pt-3 font-mono text-[9px] uppercase tracking-[0.1em] text-muted sm:text-[10px]">
                  <span>{t.figure}</span>
                  <span>{t.location}</span>
                </figcaption>
              </figure>

              <div className="absolute -start-3 top-8 bg-accent-strong px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-paper sm:-start-5">
                {t.badge}
              </div>
            </div>
          </div>
        </div>

        <dl
          className="hero-rise grid grid-cols-1 border-t border-rule sm:grid-cols-3"
          style={{ "--rise-delay": "320ms" }}
        >
          {t.facts.map((fact, index) => (
            <div
              key={fact.value}
              className={`flex flex-col gap-1.5 border-b border-rule py-5 sm:border-b-0 sm:py-6 ${
                index < t.facts.length - 1
                  ? "sm:border-e sm:border-rule sm:pe-6"
                  : ""
              } ${index > 0 ? "sm:ps-6" : ""}`}
            >
              <dt className="order-2 text-sm leading-snug text-muted">
                {fact.label}
              </dt>
              <dd className="order-1 font-display text-[2rem] leading-none text-ink sm:text-[2.15rem]">
                <span dir="ltr">{fact.value}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
