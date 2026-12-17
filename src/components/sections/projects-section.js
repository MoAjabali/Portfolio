"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/social-icons";
import { useLanguage } from "@/context/LanguageContext";

const projectData = [
  {
    id: "sader",
    category: "full-stack",
    videoUrl: "/sader.webm",
    posterUrl: "/posters/sader.jpg",
    tags: ["Laravel", "REST API", "MySQL", "React", "Next.js"],
    liveLink: "https://sader-frontend.vercel.app/",
    repoLink: "https://github.com/MoAjabali/sader-frontend",
    title: {
      en: "Sader | Online Store",
      ar: "سدر | متجر إلكتروني",
    },
    description: {
      en: "A full-featured online store for organic products built with Next.js and React, connected to a Laravel API with complete product, order, favourites, and account management.",
      ar: "متجر إلكتروني كامل للمنتجات العضوية مبني بـ Next.js وReact، ومتصل بـ API باستخدام Laravel، مع إدارة كاملة للمنتجات والطلبات والمفضلة والحسابات.",
    },
  },
  {
    id: "hashtag-it",
    category: "full-stack",
    videoUrl: "/hashtagit.webm",
    posterUrl: "/posters/hashtagit.jpg",
    tags: ["PHP", "MySQL", "MVC"],
    liveLink: "http://mini-twitter.fwh.is",
    repoLink: "https://github.com/MoAjabali/php-simpleAPI-blog",
    title: {
      en: "Hashtag It | Social Platform",
      ar: "Hashtag It | منصة تواصل اجتماعي",
    },
    description: {
      en: "A mini-Twitter social platform built with PHP and an advanced MVC structure, handling users, posts, interactions, and following as a scalable foundation.",
      ar: "منصة تواصل اجتماعي مصغّرة مبنية بـ PHP وهندسة MVC متقدمة، تدير المستخدمين والمنشورات والتفاعلات والمتابعة كأساس قابل للتوسع.",
    },
  },
  {
    id: "roud-map",
    category: "full-stack",
    videoUrl: "/roud.webm",
    posterUrl: "/posters/roud.jpg",
    tags: ["PHP", "MySQL", "MVC", "Bootstrap 5"],
    repoLink: "https://github.com/MoAjabali/RoudMap",
    title: {
      en: "Roud Map | Learning Paths",
      ar: "خرائط التعلم | مسارات تعليمية",
    },
    description: {
      en: "A roadmap-based educational platform built on a custom PHP MVC architecture, with structured specialization paths, skill breakdowns, and user authentication.",
      ar: "منصة تعليمية لإدارة المسارات التقنية مبنية بهندسة MVC باستخدام PHP، تتيح عرض التخصصات وتفكيك المهارات وربطها بالمصادر مع دعم تسجيل المستخدمين.",
    },
  },
  {
    id: "simple-blog",
    category: "full-stack",
    videoUrl: "/blog.webm",
    posterUrl: "/posters/blog.jpg",
    tags: ["PHP", "MySQL", "MVC", "REST API", "React", "Next.js"],
    repoLink: "https://github.com/MoAjabali/react-simpleApi-blog",
    title: {
      en: "My Simple Blog | Publishing System",
      ar: "مدونتي البسيطة | نظام إدارة محتوى",
    },
    description: {
      en: "A full-stack blogging platform powered by a custom PHP MVC API and a separate React client, with JWT authentication and complete content management.",
      ar: "منصة تدوين متكاملة تعتمد على API مبنية بـ PHP وفق نمط MVC، مع واجهة React مستقلة تدعم مصادقة JWT وإدارة كاملة للمحتوى.",
    },
  },
  {
    id: "tk-plus",
    category: "full-stack",
    videoUrl: "/tkplus.webm",
    posterUrl: "/posters/tkplus.jpg",
    tags: ["Node.js", "Express.js", "MySQL", "HTML", "CSS", "JS"],
    liveLink: "https://moajabali.github.io/tkplus-frontend/",
    repoLink: "https://github.com/MoAjabali/tkplus-frontend",
    title: {
      en: "TK Plus | Event Management",
      ar: "تذكر+ | إدارة الفعاليات",
    },
    description: {
      en: "A full-stack event management application with interactive public pages and an admin dashboard for controlling events, tickets, and users.",
      ar: "تطبيق ويب كامل لإدارة الفعاليات، يشمل واجهة مستخدم تفاعلية ولوحة تحكم للإدارة مع إدارة الفعاليات والتذاكر والمستخدمين.",
    },
  },
  {
    id: "weather-app",
    category: "frontend",
    videoUrl: "/wather-app.webm",
    posterUrl: "/posters/wather-app.jpg",
    tags: ["React.js", "Tailwind CSS", "Vite", "Axios", "i18next"],
    liveLink: "https://react-simple-weatherapp.vercel.app/",
    repoLink: "https://github.com/MoAjabali/react-simple-weatherapp",
    title: {
      en: "Weather App | Bilingual React App",
      ar: "المناخ | تطبيق React للطقس",
    },
    description: {
      en: "A responsive weather application built with React, featuring real-time API data and full Arabic/English support with dynamic RTL/LTR switching.",
      ar: "تطبيق ويب تفاعلي لعرض بيانات الطقس مبني بـ React، يدعم العربية والإنجليزية مع تبديل RTL/LTR ديناميكيًا ويعتمد على API حقيقي للبيانات اللحظية.",
    },
  },
  {
    id: "node-articles",
    category: "full-stack",
    videoUrl: "/nodejs-article.webm",
    posterUrl: "/posters/nodejs-article.jpg",
    tags: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap"],
    liveLink: "https://articles-nodejs-8akj.onrender.com/",
    repoLink: "https://github.com/MoAjabali/articles-nodejs",
    title: {
      en: "Articles Node.js | Content Manager",
      ar: "مقالات Node.js | إدارة المحتوى",
    },
    description: {
      en: "A full-stack article management application built with Node.js, Express, and MongoDB, where users can create, read, update, and delete articles.",
      ar: "تطبيق ويب متكامل لإدارة المقالات مبني بـ Node.js وExpress وMongoDB، يتيح إنشاء المقالات وقراءتها وتحديثها وحذفها.",
    },
  },
  {
    id: "react-todo",
    category: "frontend",
    videoUrl: "/react-todolist-ar.webm",
    posterUrl: "/posters/react-todolist-ar.jpg",
    tags: ["React.js", "MUI"],
    liveLink: "https://react-todolist-ar.vercel.app/",
    repoLink: "https://github.com/MoAjabali/react-todolist-ar",
    title: {
      en: "Tasks | React Todo List",
      ar: "مهامي | تطبيق React للمهام",
    },
    description: {
      en: "A clean task manager built with React where users can create, view, edit, and delete daily tasks through a responsive, accessible interface.",
      ar: "تطبيق بسيط لإدارة المهام اليومية مبني بـ React، يتيح إنشاء المهام وعرضها وتعديلها وحذفها عبر واجهة متجاوبة وسهلة الاستخدام.",
    },
  },
  {
    id: "elzero-dashboard",
    category: "frontend",
    videoUrl: "/elzero-template-4.webm",
    posterUrl: "/posters/elzero-template-4.jpg",
    tags: ["Pug.js", "SCSS", "Dashboard"],
    liveLink:
      "https://moajabali.github.io/Elzero-Template-Four/dist/dashboard.html",
    repoLink: "https://github.com/MoAjabali/Elzero-Template-Four",
    title: {
      en: "Elzero | Admin Dashboard",
      ar: "الزيرو | لوحة تحكم",
    },
    description: {
      en: "A fully responsive dashboard template built with Pug and SCSS, featuring organised sections, smooth interactions, and cross-browser compatibility.",
      ar: "قالب لوحة تحكم متجاوب بالكامل مبني بـ Pug وSCSS، يتميز بأقسام منظمة وتفاعلات سلسة وتوافق مع مختلف المتصفحات.",
    },
  },
  {
    id: "book-club",
    category: "full-stack",
    videoUrl: "/book-club.webm",
    posterUrl: "/posters/book-club.jpg",
    tags: ["PHP", "MySQL", "Authentication", "Bootstrap"],
    repoLink: "https://github.com/MoAjabali/Book-Club",
    title: {
      en: "Book Club | Digital Library",
      ar: "Book Club | مكتبة رقمية",
    },
    description: {
      en: "A full-stack digital library built with PHP and MySQL. Users can add, browse, edit, and delete books, upload files, and search the collection.",
      ar: "تطبيق ويب لإدارة مكتبة رقمية مبني بـ PHP وMySQL، يتيح إضافة الكتب وعرضها وتعديلها وحذفها، مع رفع الملفات والبحث في المجموعة.",
    },
  },
  {
    id: "real-estate",
    category: "full-stack",
    videoUrl: "/laravelProperty.webm",
    posterUrl: "/posters/laravelProperty.jpg",
    tags: ["Laravel", "MySQL", "Blade", "Bootstrap"],
    repoLink: "https://github.com/MoAjabali/laravelProperty",
    title: {
      en: "Real Estate | Property Manager",
      ar: "نظام إدارة العقارات",
    },
    description: {
      en: "A full-stack real estate management application built with Laravel and MySQL, where users can create, view, update, and delete property listings.",
      ar: "تطبيق ويب متكامل لإدارة العقارات مبني بـ Laravel وMySQL، يتيح إضافة العقارات وعرضها وتعديلها وحذفها عبر واجهة Blade.",
    },
  },
  {
    id: "elzero-multisection",
    category: "frontend",
    videoUrl: "/elzero-template3.webm",
    posterUrl: "/posters/elzero-template3.jpg",
    tags: ["HTML", "CSS", "JavaScript", "Animation"],
    liveLink: "https://MoAjabali.github.io/Elzero.elzero-template-three/",
    repoLink: "https://github.com/MoAjabali/Elzero.elzero-template-three",
    title: {
      en: "Elzero | Multi-section Website",
      ar: "الزيرو | موقع متعدد الأقسام",
    },
    description: {
      en: "An interactive multi-section website template built with HTML, CSS, and JavaScript animation, with a strong hero and responsive layouts across devices.",
      ar: "قالب موقع تفاعلي متعدد الأقسام مبني بـ HTML وCSS وJavaScript، يتميز بقسم رئيسي قوي وتصميم متجاوب على مختلف الأجهزة.",
    },
  },
  {
    id: "kasper",
    category: "frontend",
    videoUrl: "/elzero-template2.webm",
    posterUrl: "/posters/elzero-template2.jpg",
    tags: ["HTML", "CSS", "Landing Page", "Responsive"],
    liveLink: "https://MoAjabali.github.io/Kasper.elzero-template/",
    repoLink: "https://github.com/MoAjabali/Kasper.elzero-template",
    title: {
      en: "Kasper | Agency Landing Page",
      ar: "كاسبر | صفحة هبوط",
    },
    description: {
      en: "A one-page agency landing site with hero, services, portfolio, and supporting sections, designed to present work clearly and responsively.",
      ar: "موقع هبوط من صفحة واحدة يضم أقسامًا مثل الرئيسية والخدمات والمحفظة والمزيد، مصمم لعرض الأعمال بوضوح وتجاوب.",
    },
  },
  {
    id: "calculator",
    category: "frontend",
    videoUrl: "/calc.webm",
    posterUrl: "/posters/calc.jpg",
    tags: ["HTML", "CSS", "JS", "Theme Switcher"],
    liveLink:
      "https://MoAjabali.github.io/Calc-FrontendMentore-challenge/",
    repoLink:
      "https://github.com/MoAjabali/Calc-FrontendMentore-challenge",
    title: {
      en: "Calculator | Frontend Mentor",
      ar: "الآلة الحاسبة | تحدي Frontend Mentor",
    },
    description: {
      en: "A stylish, user-friendly calculator built for a Frontend Mentor challenge, including a theme switcher and keyboard-friendly interactions.",
      ar: "آلة حاسبة ويب أنيقة وسهلة الاستخدام أُنشئت ضمن تحدي Frontend Mentor، وتتضمن مبدّل سمات وتفاعلات مريحة.",
    },
  },
  {
    id: "age-calc",
    category: "frontend",
    videoUrl: "/age-calc.webm",
    posterUrl: "/posters/age-calc.jpg",
    tags: ["HTML", "CSS", "JS", "Form Validation"],
    liveLink: "https://MoAjabali.github.io/Kasper.elzero-template/",
    repoLink: "https://github.com/MoAjabali/Kasper.elzero-template",
    title: {
      en: "LifeClock | Age Calculator",
      ar: "ساعة الحياة | حاسبة العمر",
    },
    description: {
      en: "An interactive age calculator built with HTML, CSS, and JavaScript. Users enter a birth date and see their exact age in years, months, and days.",
      ar: "حاسبة عمر تفاعلية مبنية بـ HTML وCSS وJavaScript، يُدخل المستخدم تاريخ ميلاده ليرى عمره بالسنوات والأشهر والأيام.",
    },
  },
  {
    id: "leon",
    category: "frontend",
    videoUrl: "/elzero-template1.webm",
    posterUrl: "/posters/elzero-template1.jpg",
    tags: ["HTML", "CSS", "Landing Page", "Responsive"],
    liveLink: "https://MoAjabali.github.io/Leon.elzero-template/",
    repoLink: "https://github.com/MoAjabali/Leon.elzero-template",
    title: {
      en: "Leon | Minimal Landing Page",
      ar: "ليون | صفحة هبوط بسيطة",
    },
    description: {
      en: "A clean, minimal landing page with a dropdown navigation and well-structured services, portfolio, and about sections.",
      ar: "صفحة هبوط بسيطة وحديثة تحتوي على شريط تنقل بقائمة منسدلة وأقسام منظمة للخدمات والمحفظة ومن نحن.",
    },
  },
];

const categoryIds = ["all", "full-stack", "frontend"];

const ui = {
  en: {
    eyebrow: "Selected work",
    heading: "Projects built to ship.",
    intro:
      "A selection of full-stack products, APIs, and front-end builds. Each one is a real project with a live demo or source code to inspect.",
    categories: {
      all: "All work",
      "full-stack": "Full-stack",
      frontend: "Frontend",
    },
    featured: "Featured project",
    liveDemo: "Live demo",
    sourceCode: "Source code",
    previewAria: "Open project preview",
    count: (shown, total) => `Showing ${shown} of ${total} projects`,
    archiveNote: "More experiments and older work live on GitHub.",
    archiveCta: "Explore the full archive",
  },
  ar: {
    eyebrow: "أعمال مختارة",
    heading: "مشاريع مبنية للعمل.",
    intro:
      "مجموعة مختارة من تطبيقات الويب المتكاملة وواجهات الـAPI والمشاريع الأمامية. لكل مشروع عرض حي أو كود مصدري يمكن الاطلاع عليه.",
    categories: {
      all: "كل الأعمال",
      "full-stack": "تطوير متكامل",
      frontend: "واجهة أمامية",
    },
    featured: "مشروع مميز",
    liveDemo: "عرض حي",
    sourceCode: "الكود المصدري",
    previewAria: "فتح معاينة المشروع",
    count: (shown, total) => `عرض ${shown} من أصل ${total} مشروعًا`,
    archiveNote: "المزيد من التجارب والأعمال القديمة متاحة على GitHub.",
    archiveCta: "استكشف الأرشيف الكامل",
  },
};

const pad = (value) => String(value).padStart(2, "0");

function ProjectVideo({ src, title, poster }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return undefined;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncPlayback = () => {
      if (mediaQuery.matches) {
        video.pause();
      } else {
        video.play().catch(() => {});
      }
    };

    syncPlayback();

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", syncPlayback);
      return () => mediaQuery.removeEventListener("change", syncPlayback);
    }

    mediaQuery.addListener(syncPlayback);
    return () => mediaQuery.removeListener(syncPlayback);
  }, [src]);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={title}
      className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02] motion-reduce:transform-none"
    >
      {title}
    </video>
  );
}

function TagList({ tags, light = false }) {
  return (
    <ul
      className={`tag-list flex flex-wrap font-mono text-[10px] uppercase tracking-[0.08em] ${
        light ? "text-paper/60" : "text-ink/65"
      }`}
    >
      {tags.map((tag) => (
        <li key={tag}>{tag}</li>
      ))}
    </ul>
  );
}

export function ProjectsSection() {
  const { language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const t = ui[language];

  const filteredProjects =
    activeCategory === "all"
      ? projectData
      : projectData.filter((project) => project.category === activeCategory);

  const featured = filteredProjects[0];
  const supporting = filteredProjects.slice(1, 7);
  const shownCount = featured ? 1 + supporting.length : 0;

  const countFor = (categoryId) =>
    categoryId === "all"
      ? projectData.length
      : projectData.filter((project) => project.category === categoryId).length;

  return (
    <section id="projects" className="scroll-mt-24 border-b border-rule bg-paper py-20 md:py-28">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="eyebrow">{t.eyebrow}</p>
            <h2 className="mt-5 max-w-[13ch] font-display text-[clamp(2.8rem,5.4vw,5rem)] leading-[0.97] tracking-[-0.02em] text-ink">
              {t.heading}
            </h2>
          </div>
          <div className="flex items-end lg:col-span-5">
            <p className="max-w-md text-[1.02rem] leading-[1.7] text-muted">
              {t.intro}
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-y border-rule py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap items-center gap-1"
            role="group"
            aria-label={language === "en" ? "Filter projects" : "تصفية المشاريع"}
          >
            {categoryIds.map((categoryId) => (
              <button
                key={categoryId}
                type="button"
                aria-pressed={activeCategory === categoryId}
                onClick={() => setActiveCategory(categoryId)}
                className="filter-tab"
              >
                {t.categories[categoryId]}
                <span
                  className="ms-2 font-mono text-[9px] opacity-60"
                  dir="ltr"
                >
                  {pad(countFor(categoryId))}
                </span>
              </button>
            ))}
          </div>
          <p
            className="px-1 font-mono text-[10px] uppercase tracking-[0.12em] text-muted sm:px-0"
            aria-live="polite"
          >
            {t.count(shownCount, filteredProjects.length)}
          </p>
        </div>

        {featured && (
          <article className="group mt-10 grid border border-ink bg-ink text-paper lg:grid-cols-12">
            <div className="p-4 sm:p-6 lg:col-span-7 lg:p-8">
              <div className="project-media aspect-[16/10] overflow-hidden border border-paper/15 bg-ink-soft">
                <ProjectVideo
                  src={featured.videoUrl}
                  poster={featured.posterUrl}
                  title={featured.title[language]}
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 pt-2 sm:p-8 sm:pt-2 lg:col-span-5 lg:p-10">
              <div>
                <div className="flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-accent-bright">{t.featured}</span>
                  <span dir="ltr" className="text-paper/50">
                    {pad(1)} / {pad(filteredProjects.length)}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-[2.25rem] leading-[1.02] text-paper sm:text-[2.7rem] lg:text-[2.85rem]">
                  {featured.title[language]}
                </h3>

                <p className="mt-5 text-[15px] leading-[1.7] text-paper/70">
                  {featured.description[language]}
                </p>

                <div className="mt-6">
                  <TagList tags={featured.tags} light />
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-paper/15 pt-5">
                {featured.liveLink && (
                  <a
                    href={featured.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-bright !min-h-11 !px-4 !py-2.5"
                    aria-label={`${t.liveDemo}: ${featured.title[language]}`}
                  >
                    {t.liveDemo}
                    <ArrowUpRight
                      className="icon-flip-rtl h-4 w-4"
                      aria-hidden="true"
                    />
                  </a>
                )}
                <a
                  href={featured.repoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link-light min-h-11"
                  aria-label={`${t.sourceCode}: ${featured.title[language]}`}
                >
                  <GithubIcon className="h-4 w-4" />
                  {t.sourceCode}
                </a>
              </div>
            </div>
          </article>
        )}

        {supporting.length > 0 && (
          <div className="mt-14 grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
            {supporting.map((project, index) => {
              const previewLink = project.liveLink || project.repoLink;
              const cardNumber = index + 2;

              return (
                <article key={project.id} className="project-card group flex flex-col">
                  <a
                    href={previewLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-media block aspect-[16/10] overflow-hidden border border-rule bg-stone"
                    aria-label={`${t.previewAria}: ${project.title[language]}`}
                  >
                    <ProjectVideo
                      src={project.videoUrl}
                      poster={project.posterUrl}
                      title={project.title[language]}
                    />
                  </a>

                  <div className="mt-4 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                    <span>{t.categories[project.category]}</span>
                    <span dir="ltr">
                      {pad(cardNumber)} / {pad(filteredProjects.length)}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-[1.65rem] leading-[1.06] text-ink">
                    <a
                      href={previewLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline-offset-4 transition-colors hover:text-accent-strong hover:underline"
                    >
                      {project.title[language]}
                    </a>
                  </h3>

                  <p className="mt-3 text-[15px] leading-[1.65] text-muted">
                    {project.description[language]}
                  </p>

                  <div className="mt-4">
                    <TagList tags={project.tags} />
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 border-t border-rule pt-3 font-mono text-[10px] uppercase tracking-[0.1em]">
                    {project.liveLink && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-1.5 text-ink transition-colors hover:text-accent-strong"
                      >
                        {t.liveDemo}
                        <ArrowUpRight
                          className="icon-flip-rtl h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                      </a>
                    )}
                    <a
                      href={project.repoLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1.5 text-muted transition-colors hover:text-accent-strong"
                    >
                      <GithubIcon className="h-3.5 w-3.5" />
                      {t.sourceCode}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="mt-14 flex flex-col gap-4 border-t border-rule pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted">{t.archiveNote}</p>
          <Link
            href="https://github.com/MoAjabali"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link shrink-0 !text-ink"
          >
            {t.archiveCta}
            <ArrowUpRight className="icon-flip-rtl h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
