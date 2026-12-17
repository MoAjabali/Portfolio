"use client";

import { useLanguage } from "@/context/LanguageContext";

const copy = {
  en: {
    eyebrow: "About",
    heading: "Code, craft, and the full picture.",
    lead: "I'm Mohammed Aljablai — a full-stack developer who likes owning the whole problem: the data model, the API, the interface, and the small details that make a product feel fast and trustworthy.",
    p1: "My path into web development started with curiosity and became a habit of building. I learn best by shipping: taking an idea, breaking it into pieces, and turning it into something that works in the real world.",
    p2: "I care about clear structure and useful interfaces. Whether I'm shaping a database, building an API, or polishing a page, the goal is the same: software that is easy to understand, maintain, and use.",
    recordLabel: "At a glance",
    interestsLabel: "Also interested in",
    interests: "Technology, graphic design, and business.",
    record: [
      { label: "Based in", value: "Sana'a, Yemen" },
      { label: "Focus", value: "Full-stack web applications" },
      { label: "Core stack", value: "React · Next.js · Laravel · Node.js" },
      { label: "Data", value: "MySQL · MongoDB · PL/SQL" },
      { label: "Languages", value: "Arabic (native) · English (professional)" },
      { label: "Work mode", value: "Remote, with teams worldwide" },
    ],
  },
  ar: {
    eyebrow: "من أنا",
    heading: "الكود والحرفة والصورة الكاملة.",
    lead: "أنا محمد الجبلي، مطوّر ويب متكامل يهتم بالمشكلة من جميع جوانبها: نموذج البيانات، والـAPI، والواجهة، والتفاصيل الصغيرة التي تجعل المنتج سريعًا وموثوقًا.",
    p1: "بدأت رحلتي مع تطوير الويب من الفضول، ثم تحوّلت إلى عادة يومية في البناء والتعلّم. أتعلّم بالممارسة: آخذ الفكرة، أفكّكها، ثم أحوّلها إلى شيء يعمل على أرض الواقع.",
    p2: "أهتم بالتنظيم الواضح والواجهات المفيدة. سواء كنت أصمّم قاعدة بيانات أو أبني API أو أُحسن صفحة، فالهدف واحد: برمجيات سهلة الفهم والصيانة والاستخدام.",
    recordLabel: "نظرة سريعة",
    interestsLabel: "أهتم أيضًا بـ",
    interests: "التقنية، تصميم الجرافيك، والأعمال.",
    record: [
      { label: "الموقع", value: "صنعاء، اليمن" },
      { label: "التركيز", value: "تطبيقات الويب المتكاملة" },
      { label: "التقنيات الأساسية", value: "React · Next.js · Laravel · Node.js" },
      { label: "قواعد البيانات", value: "MySQL · MongoDB · PL/SQL" },
      { label: "اللغات", value: "العربية (اللغة الأم) · الإنجليزية (احترافية)" },
      { label: "نمط العمل", value: "عن بُعد، مع فرق حول العالم" },
    ],
  },
};

export function AboutMeSection() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section id="about" className="scroll-mt-24 border-b border-rule bg-paper py-20 md:py-28">
      <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="mt-5 max-w-[11ch] font-display text-[clamp(2.7rem,4.6vw,4.4rem)] leading-[0.98] tracking-[-0.02em] text-ink">
            {t.heading}
          </h2>
        </div>

        <div className="lg:col-span-8">
          <p className="max-w-[46rem] font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.14] tracking-[-0.01em] text-ink">
            {t.lead}
          </p>

          <div className="mt-8 grid gap-5 border-s-2 border-accent-strong ps-5 text-[1rem] leading-[1.75] text-muted sm:ps-6 md:grid-cols-2 md:gap-8">
            <p>{t.p1}</p>
            <p>{t.p2}</p>
          </div>

          <div className="mt-12">
            <p className="eyebrow">{t.recordLabel}</p>
            <dl className="mt-4 grid border-t border-rule-strong sm:grid-cols-2 sm:gap-x-10">
              {t.record.map((item) => (
                <div
                  key={item.label}
                  className="grid grid-cols-[7.25rem_1fr] gap-4 border-b border-rule py-3.5"
                >
                  <dt className="font-mono text-[10px] uppercase leading-5 tracking-[0.1em] text-muted">
                    {item.label}
                  </dt>
                  <dd className="text-[15px] leading-relaxed text-ink">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-sm leading-relaxed text-muted">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink">
                {t.interestsLabel}:
              </span>{" "}
              {t.interests}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
