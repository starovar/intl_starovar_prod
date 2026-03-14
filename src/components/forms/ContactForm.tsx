"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ContactForm() {
  const t = useTranslations("Contact");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    callback: false,
  });

  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string; message?: string }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    const newErrors: typeof errors = {};

    if (form.name.trim().length === 0) newErrors.name = t("nameRequired");
    if (form.callback && form.phone.trim().length === 0) newErrors.phone = t("phoneRequired");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = t("emailInvalid");
    if (!form.message.trim().match(/\p{L}{3,}/u)) newErrors.message = t("messageRequired");

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setStatus("idle");
      return;
    }

    setErrors({});
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setStatus("success");
        setForm({ name: "", phone: "", email: "", message: "", callback: false });
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const baseInputClasses =
    "bg-[#111] rounded px-4 py-3 text-[#d6c4b2] placeholder-[#777] focus:outline-none focus:border-[#6faa4f] border";

  const ErrorBlock = ({ text }: { text: string }) => (
    <div className="flex items-center gap-2 text-[#f87171] text-sm fade-in">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4 fill-[#f87171]" viewBox="0 0 24 24">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 
          10-4.48 10-10S17.52 2 12 2zm0 15c-.55 
          0-1-.45-1-1s.45-1 1-1 1 .45 1 
          1-.45 1-1 1zm1-4h-2V7h2v6z" />
      </svg>
      <span>{text}</span>
    </div>
  );

  return (
    <section className="bg-gradient-to-br from-[#0c0c0c] via-[#111] to-[#0c0c0c] py-24 px-6 md:px-12 xl:px-24 border-t border-[#2a2a2a] text-[#d6c4b2] relative">
      <div className="absolute inset-0 pointer-events-none z-0 bg-[url('/textures/grain.svg')] opacity-10 mix-blend-overlay" />
      <div className="relative z-10 max-w-2xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold uppercase tracking-widest text-[#6faa4f] mb-10 text-center">
          {t("title")}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Name */}
          <div className="flex flex-col gap-1">
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder={t("name")}
              required
              className={`${baseInputClasses} ${errors.name ? "border-[#f87171] text-[#f87171]" : "border-[#1a1a1a]"}`}
            />
            {errors.name && <ErrorBlock text={errors.name} />}
          </div>

          {/* Phone */}
          <div className="flex flex-col gap-1">
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              placeholder={t("phone")}
              required={form.callback}
              className={`${baseInputClasses} ${errors.phone ? "border-[#f87171] text-[#f87171]" : "border-[#1a1a1a]"}`}
            />
            {errors.phone && <ErrorBlock text={errors.phone} />}
          </div>

          {/* Email */}
          <div className="flex flex-col gap-1">
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder={t("email")}
              required
              autoComplete="email"
              className={`${baseInputClasses} ${errors.email ? "border-[#f87171] text-[#f87171]" : "border-[#1a1a1a]"}`}
            />
            {errors.email && <ErrorBlock text={errors.email} />}
          </div>

          {/* Message */}
          <div className="flex flex-col gap-1">
            <textarea
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder={t("message")}
              required
              className={`bg-[#111] rounded px-4 py-3 min-h-[120px] leading-relaxed text-[#d6c4b2] placeholder-[#666] resize-none focus:outline-none focus:border-[#6faa4f] border ${
                errors.message ? "border-[#f87171] text-[#f87171]" : "border-[#1a1a1a]"
              }`}
            />
            {errors.message && <ErrorBlock text={errors.message} />}
          </div>

          {/* Callback */}
          <label className="flex items-center gap-3 text-sm text-[#d6c4b2] cursor-pointer bg-[#111] border border-[#1a1a1a] rounded px-4 py-3 hover:border-[#6faa4f] transition-colors duration-200">
            <input
              type="checkbox"
              name="callback"
              checked={form.callback}
              onChange={handleChange}
              className="accent-[#6faa4f] cursor-pointer"
            />
            <span>{t("callback")}</span>
          </label>

          {/* Submit */}
          <button
            type="submit"
            disabled={status === "loading"}
            className={`bg-[#c8a25f] text-[#0c0c0c] font-semibold uppercase tracking-wide py-3 rounded-full transition-colors duration-200 ${
              status === "loading" ? "opacity-60 cursor-not-allowed" : "hover:bg-[#6faa4f] hover:cursor-pointer"
            }`}
          >
            {status === "loading" ? t("sending") : t("submit")}
          </button>

          {/* Status */}
          {status === "success" && <p className="text-sm text-[#4ade80] text-center">{t("success")}</p>}
          {status === "error" && <p className="text-sm text-[#f87171] text-center">{t("error")}</p>}
        </form>

        <p className="text-xs text-[#888] text-center leading-relaxed mt-6">
          Надсилаючи запит, ви погоджуєтесь з нашими&nbsp;
          <a
            href="/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#c8a25f] hover:text-[#6faa4f] transition-colors duration-200"
          >
            умовами використання
          </a>
          &nbsp;та&nbsp;
          <a
            href="/privacy-policy"
            target="_blank"
            rel="noopener noreferrer"
            className="underline text-[#c8a25f] hover:text-[#6faa4f] transition-colors duration-200"
          >
            політикою конфіденційності
          </a>
          .
        </p>
      </div>
    </section>
  );
}
