"use client";

import {
  Braces,
  Code2,
  Gauge,
  Layers,
  RefreshCw,
  Wrench,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const skillGroups = [
  {
    key: "frontend",
    title: { en: "Frontend", ar: "الواجهة الأمامية" },
    skills: [
      "HTML / Pug.js",
      "CSS / SCSS",
      "JavaScript (ES6+)",
      "React / Next.js",
      "Tailwind CSS",
      "Bootstrap",
      "MUI",
      "shadcn/ui",
      "Gulp.js",
    ],
  },
  {
    key: "backend",
    title: { en: "Backend & data", ar: "الخادم والبيانات" },
    skills: [
      "Node.js / Express",
      "PHP",
      "Laravel",
      "MySQL",
      "PL/SQL",
      "MongoDB",
    ],
  },
  {
    key: "foundations",
    title: { en: "Languages & tools", ar: "اللغات والأدوات" },
    skills: ["Git & GitHub", "Java", "C++", "Python"],
  },
  {
    key: "ai-workflow",
    title: { en: "AI-assisted workflow", ar: "أدوات الذكاء الاصطناعي" },
    skills: [
      "AI Chat",
      "Firebase Studio",
      "Canva Code",
      "Frontier AI (frontend generator)",
    ],
  },
];

const services = [
  {
    icon: Code2,
    title: {
      en: "Full-Stack Web Development",
      ar: "تطوير ويب متكامل",
    },
    description: {
      en: "Complete web applications built from scratch with Laravel, Node.js, React, and Next.js — for startups and medium-sized products.",
      ar: "بناء تطبيقات ويب كاملة من الصفر باستخدام Laravel وNode.js وReact وNext.js، للشركات الناشئة والمشاريع متوسطة الحجم.",
    },
  },
  {
    icon: Braces,
    title: {
      en: "RESTful API Development",
      ar: "تطوير واجهات RESTful",
    },
    description: {
      en: "Secure APIs with Laravel or Node.js, including JWT authentication, clear documentation, and tested endpoints.",
      ar: "إنشاء واجهات برمجية آمنة باستخدام Laravel أو Node.js، مع مصادقة JWT وتوثيق واضح واختبار للنقاط النهائية.",
    },
  },
  {
    icon: Layers,
    title: {
      en: "Interactive Frontend Development",
      ar: "تطوير واجهات أمامية تفاعلية",
    },
    description: {
      en: "Turning designs into responsive, accessible interfaces with React, Next.js, and Tailwind CSS.",
      ar: "تحويل التصاميم إلى واجهات متجاوبة وسهلة الوصول باستخدام React وNext.js وTailwind CSS.",
    },
  },
  {
    icon: Gauge,
    title: {
      en: "Performance Optimization",
      ar: "تحسين الأداء",
    },
    description: {
      en: "Improving loading speed, technical SEO, and the everyday experience of using a web product.",
      ar: "تحسين سرعة التحميل وتحسين محركات البحث التقني وتجربة الاستخدام اليومية للمنتج.",
    },
  },
  {
    icon: Wrench,
    title: {
      en: "Bug Fixing & Maintenance",
      ar: "إصلاح الأخطاء والصيانة",
    },
    description: {
      en: "Practical technical support, dependency updates, and careful fixes that keep existing systems running smoothly.",
      ar: "دعم فني عملي وتحديثات للمكتبات وإصلاحات دقيقة تحافظ على استقرار الأنظمة القائمة.",
    },
  },
  {
    icon: RefreshCw,
    title: {
      en: "System Modernization",
      ar: "تحديث الأنظمة",
    },
    description: {
      en: "Upgrading legacy interfaces and backends with modern tools, clearer structure, and safer practices.",
      ar: "ترقية الواجهات والأنظمة القديمة بأدوات حديثة وبنية أوضح وممارسات أكثر أمانًا.",
    },
  },
];

const copy = {
  en: {
    skillsEyebrow: "Expertise",
    skillsHeading: "Tools I reach for.",
    skillsIntro:
      "I choose tools around the problem, not the other way round. These are the ones I use most to design, build, and ship web applications.",
    softLabel: "Ways of working",
    softSkills: [
      "Problem solving",
      "Team collaboration",
      "Adaptability",
      "Presentation",
    ],
    servicesEyebrow: "Services",
    servicesHeading: "From first commit to long-term maintenance.",
    servicesIntro:
      "I can join at any stage — a new build, a stalled product, or a system that needs a second pair of hands.",
  },
  ar: {
    skillsEyebrow: "خبراتي",
    skillsHeading: "الأدوات التي أعتمد عليها.",
    skillsIntro:
      "أختار الأدوات حسب المشكلة، لا العكس. هذه أكثر الأدوات التي أستخدمها لتصميم تطبيقات الويب وبنائها وإطلاقها.",
    softLabel: "طريقة العمل",
    softSkills: [
      "حل المشكلات",
      "العمل الجماعي",
      "التكيّف السريع",
      "العروض التقديمية",
    ],
    servicesEyebrow: "خدماتي",
    servicesHeading: "من أول Commit إلى الصيانة طويلة الأمد.",
    servicesIntro:
      "يمكنني الانضمام في أي مرحلة — مشروع جديد، منتج متوقف، أو نظام يحتاج إلى يد إضافية خبيرة.",
  },
};

export function ExpertiseSection() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section
      id="skills"
      className="scroll-mt-24 border-b border-rule bg-stone py-20 md:py-28"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">{t.skillsEyebrow}</p>
            <h2 className="mt-5 max-w-[12ch] font-display text-[clamp(2.7rem,4.8vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-ink">
              {t.skillsHeading}
            </h2>
          </div>
          <div className="flex items-end lg:col-span-6">
            <p className="max-w-lg text-[1.02rem] leading-[1.7] text-muted">
              {t.skillsIntro}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.key} className="border-t border-rule-strong pt-5">
              <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-accent-strong">
                {group.title[language]}
              </h3>
              <ul className="mt-4">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="border-b border-rule py-2.5 text-[15px] leading-snug text-ink last:border-b-0"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-rule-strong pt-5 md:flex-row md:items-start md:gap-10">
          <p className="eyebrow shrink-0 md:w-44">{t.softLabel}</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
            {t.softSkills.map((skill) => (
              <li
                key={skill}
                className="flex items-center gap-2.5 text-[15px] text-ink"
              >
                <span
                  className="h-1.5 w-1.5 bg-accent-strong"
                  aria-hidden="true"
                />
                {skill}
              </li>
            ))}
          </ul>
        </div>

        <div
          id="services"
          className="mt-20 scroll-mt-24 border-t border-rule-strong pt-12 md:mt-28 md:pt-14"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <p className="eyebrow">{t.servicesEyebrow}</p>
              <h2 className="mt-5 max-w-[15ch] font-display text-[clamp(2.6rem,4.5vw,4.2rem)] leading-[1] tracking-[-0.02em] text-ink">
                {t.servicesHeading}
              </h2>
            </div>
            <div className="flex items-end lg:col-span-5">
              <p className="max-w-md text-[1.02rem] leading-[1.7] text-muted">
                {t.servicesIntro}
              </p>
            </div>
          </div>

          <div className="mt-10 grid border-t border-rule-strong md:grid-cols-2 md:gap-x-10">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.title.en}
                  className={`flex gap-4 border-b border-rule py-6 ${
                    index % 2 === 0 ? "md:pe-6" : ""
                  }`}
                >
                  <Icon
                    className="mt-1 h-5 w-5 shrink-0 text-accent-strong"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-xl font-semibold leading-snug text-ink">
                      {service.title[language]}
                    </h3>
                    <p className="mt-2 max-w-xl text-[15px] leading-[1.7] text-muted">
                      {service.description[language]}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
