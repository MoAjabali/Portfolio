"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import emailjs from "@emailjs/browser";
import { ArrowUpRight, Mail, MapPin, Phone, Send } from "lucide-react";
import {
  FacebookIcon,
  GithubIcon,
  LinkedinIcon,
  XIcon,
} from "@/components/ui/social-icons";
import { toast } from "@/components/ui/toast";
import { useLanguage } from "@/context/LanguageContext";

const schemaEn = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please enter your name (at least 2 characters)." }),
  email: z
    .string()
    .trim()
    .email({ message: "Please enter a valid email address." }),
  message: z
    .string()
    .trim()
    .min(10, { message: "Please write a message of at least 10 characters." }),
});

const schemaAr = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "يرجى إدخال الاسم (حرفان على الأقل)." }),
  email: z
    .string()
    .trim()
    .email({ message: "يرجى إدخال بريد إلكتروني صحيح." }),
  message: z
    .string()
    .trim()
    .min(10, { message: "يرجى كتابة رسالة من 10 أحرف على الأقل." }),
});

const socials = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/moajabali/",
    icon: LinkedinIcon,
  },
  {
    label: "GitHub",
    href: "https://github.com/MoAjabali",
    icon: GithubIcon,
  },
  {
    label: "X / Twitter",
    href: "https://x.com/MoAjabali",
    icon: XIcon,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/MoAjabali",
    icon: FacebookIcon,
  },
];

const copy = {
  en: {
    eyebrow: "Contact",
    headingBefore: "Have a project in mind?",
    headingAccent: "Let's build it properly.",
    body: "Tell me what you're building, where you're stuck, or where you need a second pair of hands. Share a few details and I'll get back to you by email.",
    directLabel: "Direct contact",
    onlineLabel: "Find me online",
    location: "Sana'a, Yemen",
    formEyebrow: "Reply card",
    formTitle: "Send a message",
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Email address",
    emailPlaceholder: "you@example.com",
    messageLabel: "Your message",
    messagePlaceholder: "Tell me about the project, the problem, or just say hello.",
    sendButton: "Send message",
    sending: "Sending...",
    formNote: "Your details are only used to reply to this message.",
    successTitle: "Message sent successfully",
    successDesc: "Thanks for reaching out. I'll get back to you by email soon.",
    errorTitle: "Failed to send message",
    errorDesc: "Please try again or email me directly at Mohammed.Aljablai@gmail.com.",
    emailAria: "Email Mohammed Aljablai",
  },
  ar: {
    eyebrow: "تواصل",
    headingBefore: "لديك فكرة مشروع؟",
    headingAccent: "لنجعلها تعمل بشكل صحيح.",
    body: "أخبرني بما تبنيه، أو أين تتعطّل الأمور، أو أين تحتاج إلى يد إضافية. شاركني بعض التفاصيل وسأعود إليك عبر البريد الإلكتروني.",
    directLabel: "تواصل مباشر",
    onlineLabel: "تابعني على الإنترنت",
    location: "صنعاء، اليمن",
    formEyebrow: "بطاقة رد",
    formTitle: "أرسل رسالة",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "اسمك",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "you@example.com",
    messageLabel: "رسالتك",
    messagePlaceholder: "أخبرني عن المشروع أو المشكلة، أو فقط قل مرحبًا.",
    sendButton: "إرسال الرسالة",
    sending: "جاري الإرسال...",
    formNote: "تُستخدم بياناتك فقط للرد على هذه الرسالة.",
    successTitle: "تم إرسال الرسالة بنجاح",
    successDesc: "شكرًا لتواصلك، سأرد عليك عبر البريد الإلكتروني قريبًا.",
    errorTitle: "تعذّر إرسال الرسالة",
    errorDesc: "يرجى المحاولة مرة أخرى أو مراسلتي مباشرة على Mohammed.Aljablai@gmail.com.",
    emailAria: "راسل محمد الجبلي عبر البريد",
  },
};

export function ContactSection() {
  const { language } = useLanguage();
  const t = copy[language];
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(language === "ar" ? schemaAr : schemaEn),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  async function onSubmit(values) {
    try {
      const templateParams = {
        from_name: values.name,
        from_email: values.email,
        message: values.message,
        to_email: "Mohammed.Aljablai@gmail.com",
      };

      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
        templateParams,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      );

      toast.add({
        title: t.successTitle,
        description: t.successDesc,
        type: "success",
      });

      reset();
    } catch (error) {
      console.error("Error sending email:", error);
      toast.add({
        title: t.errorTitle,
        description: t.errorDesc,
        type: "error",
      });
    }
  }

  return (
    <section
      id="contact"
      className="on-ink scroll-mt-24 border-b border-paper/10 bg-ink py-20 text-paper md:py-28"
    >
      <div className="shell grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow">{t.eyebrow}</p>
          <h2 className="mt-5 max-w-[13ch] font-display text-[clamp(2.8rem,5.2vw,4.9rem)] leading-[0.97] tracking-[-0.02em] text-paper">
            {t.headingBefore}{" "}
            <em className="italic text-accent-bright">{t.headingAccent}</em>
          </h2>
          <p className="mt-6 max-w-lg text-[1.05rem] leading-[1.75] text-paper/70">
            {t.body}
          </p>

          <div className="mt-10 border-t border-paper/15 pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
              {t.directLabel}
            </p>
            <a
              href="mailto:Mohammed.Aljablai@gmail.com"
              dir="ltr"
              aria-label={t.emailAria}
              className="contact-email mt-3 inline-block max-w-full break-words font-display leading-tight text-paper underline decoration-paper/30 underline-offset-8 transition-colors hover:text-accent-bright hover:decoration-accent-bright"
            >
              Mohammed.Aljablai@gmail.com
            </a>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-1 text-sm text-paper/70">
              <a
                href="tel:+967770201264"
                dir="ltr"
                className="inline-flex min-h-10 items-center gap-2 transition-colors hover:text-accent-bright"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                +967 770 201 264
              </a>
              <span className="inline-flex min-h-10 items-center gap-2">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                {t.location}
              </span>
            </div>
          </div>

          <div className="mt-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-paper/45">
              {t.onlineLabel}
            </p>
            <ul className="mt-3 grid border-t border-paper/15 sm:max-w-md sm:grid-cols-2 sm:gap-x-6">
              {socials.map((social) => {
                const Icon = social.icon;

                return (
                  <li key={social.label} className="border-b border-paper/15">
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-h-12 items-center justify-between gap-3 text-sm text-paper/80 transition-colors hover:text-accent-bright"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4" />
                        {social.label}
                      </span>
                      <ArrowUpRight
                        className="icon-flip-rtl h-4 w-4 opacity-50 transition-opacity group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="border border-paper/25 bg-paper p-6 text-ink sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-rule-strong pb-5">
              <div>
                <p className="eyebrow">{t.formEyebrow}</p>
                <h3 className="mt-3 font-display text-[2rem] leading-none text-ink">
                  {t.formTitle}
                </h3>
              </div>
              <Send
                className="mt-1 h-5 w-5 shrink-0 text-accent-strong"
                aria-hidden="true"
              />
            </div>

            <form
              onSubmit={handleSubmit(onSubmit)}
              className="mt-6 space-y-6"
              noValidate
            >
              <div>
                <label htmlFor="name" className="field-label">
                  {t.nameLabel}
                </label>
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder={t.namePlaceholder}
                  aria-invalid={errors.name ? "true" : "false"}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="field-input mt-2"
                  {...register("name")}
                />
                {errors.name && (
                  <p id="name-error" className="field-error">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="field-label">
                  {t.emailLabel}
                </label>
                <input
                  id="email"
                  type="email"
                  dir="ltr"
                  autoComplete="email"
                  placeholder={t.emailPlaceholder}
                  aria-invalid={errors.email ? "true" : "false"}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="field-input mt-2"
                  {...register("email")}
                />
                {errors.email && (
                  <p id="email-error" className="field-error">
                    {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="field-label">
                  {t.messageLabel}
                </label>
                <textarea
                  id="message"
                  rows={5}
                  placeholder={t.messagePlaceholder}
                  aria-invalid={errors.message ? "true" : "false"}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className="field-input mt-2 min-h-36 resize-y"
                  {...register("message")}
                />
                {errors.message && (
                  <p id="message-error" className="field-error">
                    {errors.message.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-primary w-full disabled:opacity-60"
              >
                {isSubmitting ? t.sending : t.sendButton}
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
          <p className="mt-4 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.1em] text-paper/45">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {t.formNote}
          </p>
        </div>
      </div>
    </section>
  );
}
