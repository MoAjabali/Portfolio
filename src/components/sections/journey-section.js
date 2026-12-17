"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const education = [
  {
    institution: {
      en: "National University",
      ar: "الجامعة الوطنية",
    },
    degree: {
      en: "B.Sc. in Computer Science",
      ar: "بكالوريوس علوم الحاسوب",
    },
    period: "2023 — 2027",
    description: {
      en: "A comprehensive program covering programming fundamentals, problem solving, data structures, and algorithms, with additional focus on system analysis and languages including C++, Java, Assembly, and PL/SQL.",
      ar: "برنامج شامل يشمل أساسيات البرمجة وحل المشكلات وهياكل البيانات والخوارزميات، مع تركيز إضافي على تحليل النظم ولغات برمجة متعددة تشمل C++ وJava وAssembly وPL/SQL.",
    },
  },
  {
    institution: {
      en: "American French World Institute",
      ar: "المعهد الأمريكي الفرنسي العالمي",
    },
    degree: {
      en: "TOEFL iBT",
      ar: "اختبار التوفل iBT",
    },
    period: "2024 — 2025",
    description: {
      en: "Intensive training across all test sections: Reading, Listening, Speaking, and Writing, including test-taking strategies and score-boosting techniques.",
      ar: "تدريب مكثف على جميع أقسام الاختبار: القراءة والاستماع والتحدث والكتابة، مع استراتيجيات اجتياز الاختبار وتقنيات تعزيز الدرجات.",
    },
  },
  {
    institution: {
      en: "Google Developer",
      ar: "مطور جوجل",
    },
    degree: {
      en: "Python Language Course",
      ar: "دورة لغة بايثون",
    },
    period: "2024 — 2025",
    description: {
      en: "A practical course covering Python essentials: loops, conditionals, object-oriented concepts, API integration, and real-world application development.",
      ar: "دورة عملية تغطي أساسيات بايثون: الحلقات والعبارات الشرطية ومفاهيم البرمجة الكائنية وتكامل واجهات برمجة التطبيقات وتطوير التطبيقات الواقعية.",
    },
  },
  {
    institution: {
      en: "American French World Institute",
      ar: "المعهد الأمريكي الفرنسي العالمي",
    },
    degree: {
      en: "English Language Diploma — Advanced",
      ar: "دبلوم اللغة الإنجليزية — المستوى المتقدم",
    },
    period: "2023 — 2024",
    description: {
      en: "An advanced English program using the American English File curriculum, focused on vocabulary, advanced grammar, presentations, and professional communication.",
      ar: "برنامج إنجليزي متقدم باستخدام منهج American English File، يركز على المفردات والقواعد المتقدمة والعروض التقديمية والتواصل المهني.",
    },
  },
];

const courses = [
  {
    title: { en: "Laravel Course", ar: "دورة لارافيل" },
    platform: {
      en: "Tarmize Academy & Mohammed Taher",
      ar: "أكاديمية ترميز ومحمد طاهر",
    },
    description: {
      en: "Created full-stack web applications using Laravel's MVC architecture, Blade templating, and Eloquent ORM. Developed secure API endpoints with JWT authentication and built a custom CMS for blog content management.",
      ar: "أنشأت تطبيقات ويب كاملة باستخدام إطار Laravel وهيكلية MVC ومحرك Blade وEloquent ORM، وطوّرت نقاط API آمنة بمصادقة JWT، وبنيت نظام إدارة محتوى مخصصًا للمدونات.",
    },
  },
  {
    title: { en: "Node.js Course", ar: "دورة Node.js" },
    platform: {
      en: "Tarmize Academy & FreeCodeCamp",
      ar: "Tarmize Academy & FreeCodeCamp",
    },
    description: {
      en: "Built scalable server-side applications with Node.js and Express, focusing on RESTful APIs. Integrated MongoDB for NoSQL data, implemented authentication, and used EJS templating within an MVC structure.",
      ar: "صممت تطبيقات خادم قابلة للتوسع باستخدام Node.js وExpress مع التركيز على RESTful APIs، ودمجت MongoDB لإدارة البيانات غير العلائقية، ونفذت أنظمة مصادقة واستخدمت EJS ضمن بنية MVC.",
    },
  },
  {
    title: {
      en: "Elzero Web School — Back-End Development",
      ar: "Elzero Web School — تطوير الواجهة الخلفية",
    },
    platform: { en: "Elzero Web School", ar: "Elzero Web School" },
    description: {
      en: "Mastered core PHP, including object-oriented principles, sessions and cookies, and MySQL database design. Implemented MVC by building a complete book management system with full CRUD operations.",
      ar: "أتقنت أساسيات PHP بما فيها البرمجة كائنية التوجه وإدارة الجلسات والكوكيز وتصميم قواعد بيانات MySQL، ونفذت نمط MVC عبر بناء نظام متكامل لإدارة الكتب يدعم جميع عمليات CRUD.",
    },
  },
  {
    title: { en: "React Course", ar: "دورة React" },
    platform: { en: "Tarmize Academy", ar: "أكاديمية ترميز" },
    description: {
      en: "Developed dynamic interfaces with React's component model, styled applications with Material UI, and improved rendering with hooks while keeping every component responsive.",
      ar: "طوّرت واجهات ديناميكية باستخدام نموذج المكونات في React، وصممت التطبيقات بإطار Material UI، وحسّنت الأداء باستخدام Hooks مع الحفاظ على تجاوب جميع المكونات.",
    },
  },
  {
    title: {
      en: "Elzero Web School — Front-End Development",
      ar: "Elzero Web School — تطوير الواجهة الأمامية",
    },
    platform: { en: "Elzero Web School", ar: "Elzero Web School" },
    description: {
      en: "Completed an intensive front-end path covering HTML5, CSS3, modern JavaScript, and Git/GitHub. Used Pug, SCSS, and Gulp to build four production-ready projects, including landing pages and a responsive dashboard.",
      ar: "أكملت مسارًا مكثفًا في تطوير الواجهات يشمل HTML5 وCSS3 وجافاسكريبت الحديثة وGit/GitHub، واستخدمت Pug وSCSS وGulp لبناء أربعة مشاريع جاهزة للنشر، من صفحات الهبوط إلى لوحة تحكم متجاوبة.",
    },
  },
];

const copy = {
  en: {
    eyebrow: "Journey",
    heading: "Foundations, formal and self‑taught.",
    intro:
      "A computer science degree gives me the theory. A steady habit of online courses and shipping projects keeps the practice current.",
    educationLabel: "Academic record",
    selfLabel: "Self-directed training",
    selfIntro: "Courses and training paths completed alongside my degree.",
    selectedLabel: "Selected course",
    detailsLabel: "Details",
    listAria: "Choose a course to read more",
  },
  ar: {
    eyebrow: "مسيرتي",
    heading: "أساس أكاديمي، وتعلّم ذاتي مستمر.",
    intro:
      "تمنحني دراسة علوم الحاسوب الأساس النظري، بينما تُبقي الدورات العملية والمشاريع التي أبنيها الممارسة اليومية محدثة.",
    educationLabel: "السجل الأكاديمي",
    selfLabel: "التعلّم الذاتي والدورات",
    selfIntro: "دورات ومسارات تدريبية أكملتها بالتوازي مع دراستي الجامعية.",
    selectedLabel: "الدورة المختارة",
    detailsLabel: "التفاصيل",
    listAria: "اختر دورة لعرض تفاصيلها",
  },
};

const pad = (value) => String(value).padStart(2, "0");

export function JourneySection() {
  const { language } = useLanguage();
  const [activeCourse, setActiveCourse] = useState(0);
  const t = copy[language];
  const selectedCourse = courses[activeCourse];

  return (
    <section
      id="education"
      className="scroll-mt-24 border-b border-rule bg-paper py-20 md:py-28"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="mt-5 max-w-[14ch] font-display text-[clamp(2.7rem,4.8vw,4.6rem)] leading-[0.98] tracking-[-0.02em] text-ink">
              {t.heading}
            </h2>
          </div>
          <div className="flex items-end lg:col-span-6">
            <p className="max-w-lg text-[1.02rem] leading-[1.7] text-muted">
              {t.intro}
            </p>
          </div>
        </div>

        <div className="mt-12">
          <div className="border-b border-rule-strong pb-4">
            <h3 className="font-display text-[2rem] leading-none text-ink">
              {t.educationLabel}
            </h3>
          </div>

          <div className="grid md:grid-cols-2 md:gap-x-10">
            {education.map((item) => (
              <article
                key={`${item.institution.en}-${item.degree.en}`}
                className="border-b border-rule py-6"
              >
                <p
                  dir="ltr"
                  className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent-strong"
                >
                  {item.period}
                </p>
                <h4 className="mt-3 font-display text-[1.65rem] leading-[1.08] text-ink">
                  {item.degree[language]}
                </h4>
                <p className="mt-1.5 text-[15px] font-medium text-ink/80">
                  {item.institution[language]}
                </p>
                <p className="mt-3 text-[15px] leading-[1.7] text-muted">
                  {item.description[language]}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div
          id="self-learning"
          className="mt-20 scroll-mt-24 border-t border-rule pt-12 md:mt-28"
        >
          <div className="flex flex-col gap-3 border-b border-rule-strong pb-4 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="font-display text-[2rem] leading-none text-ink">
              {t.selfLabel}
            </h3>
            <p className="text-sm text-muted">{t.selfIntro}</p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <ul
                className="border-t border-rule"
                aria-label={t.listAria}
              >
                {courses.map((course, index) => {
                  const isActive = activeCourse === index;

                  return (
                    <li key={course.title.en}>
                      <button
                        type="button"
                        id={`course-tab-${index}`}
                        aria-pressed={isActive}
                        aria-controls="course-detail"
                        onClick={() => setActiveCourse(index)}
                        className={`flex w-full items-start gap-4 border-b border-rule px-4 py-4 text-start transition-colors ${
                          isActive
                            ? "bg-ink text-paper"
                            : "text-ink hover:bg-paper-deep"
                        }`}
                      >
                        <span
                          dir="ltr"
                          className={`mt-0.5 font-mono text-[10px] tracking-[0.08em] ${
                            isActive ? "text-accent-bright" : "text-muted"
                          }`}
                        >
                          {pad(index + 1)}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[15px] font-medium leading-snug">
                            {course.title[language]}
                          </span>
                          <span
                            className={`mt-1 block text-xs leading-snug ${
                              isActive ? "text-paper/60" : "text-muted"
                            }`}
                          >
                            {course.platform[language]}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-7">
              <div
                id="course-detail"
                role="region"
                aria-live="polite"
                aria-labelledby={`course-tab-${activeCourse}`}
                className="flex h-full flex-col border border-rule-strong bg-paper-deep p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="text-accent-strong">{t.selectedLabel}</span>
                  <span dir="ltr" className="text-muted">
                    {pad(activeCourse + 1)} / {pad(courses.length)}
                  </span>
                </div>

                <h4 className="mt-5 font-display text-[clamp(1.9rem,3.2vw,2.75rem)] leading-[1.06] text-ink">
                  {selectedCourse.title[language]}
                </h4>
                <p className="mt-2 text-[15px] font-medium text-accent-strong">
                  {selectedCourse.platform[language]}
                </p>

                <div className="mt-auto border-t border-rule-strong pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    {t.detailsLabel}
                  </p>
                  <p className="mt-3 text-[15px] leading-[1.75] text-muted sm:text-base">
                    {selectedCourse.description[language]}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
