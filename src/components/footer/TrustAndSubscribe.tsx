"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { footerBadges } from "./footerBadges";

export default function TrustAndSubscribe() {
  const f = useTranslations("Navbar.footer");

  return (
    <section className="relative z-10 px-6 md:px-12 xl:px-24 pt-32 pb-32 border-t border-[#1c1c1c] bg-gradient-to-br from-[#0a0a0a] via-[#111] to-[#0a0a0a] bg-[url('/textures/grain.svg')] bg-repeat">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
        {/* 🏅 Бейджи якості */}
        <div className="w-full text-center lg:text-left">
          <h2 className="text-2xl font-bold text-[#6faa4f] tracking-widest mb-4 uppercase">
            {f("badgeTitle")}
          </h2>
          <p className="text-base text-[#d6c4b2] mb-10">{f("badgeSubtitle")}</p>

          <ul className="flex flex-wrap gap-4" role="list">
            {footerBadges(f).map((badge, i) => (
              <li
                key={i}
                className="flex items-center gap-3 px-5 py-3 rounded-full bg-[#161616] text-[#d6c4b2] text-sm font-medium border border-[#2f2f2f] shadow-[inset_0_1px_0_#333] hover:shadow-[0_0_10px_#6faa4f55] transition-shadow duration-200"
              >
                <span className="text-xl">{badge.icon}</span>
                <span>{badge.label}</span>
              </li>
            ))}
          </ul>

          <p className="text-xs text-[#888] mt-8">
            {f("licenseConsent")}&nbsp;
            <Link
              href="/license"
              className="underline text-[#c8a25f] hover:text-[#6faa4f] transition-colors"
            >
              {f("licenseLink")}
            </Link>
            .
          </p>
        </div>

        {/* 📬 Підписка */}
        <div className="w-full text-center lg:text-left">
          <h2 className="text-2xl font-bold text-[#6faa4f] tracking-widest mb-4 uppercase">
            {f("subscribeTitle")}
          </h2>
          <p className="text-base text-[#d6c4b2] mb-10">{f("subscribeText")}</p>

          <form
            className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            aria-label="subscribe-form"
          >
            <input
              type="email"
              placeholder={f("subscribePlaceholder")}
              className="bg-[#0f0f0f] border border-[#2a2a2a] rounded-full px-5 py-3 text-[#d6c4b2] placeholder-[#777] focus:outline-none focus:ring-2 focus:ring-[#6faa4f] transition-all duration-200 w-full sm:w-auto lg:min-w-[260px] shadow-inner"
            />
            <button
              type="submit"
              className="bg-[#c8a25f] text-[#0a0a0a] lg:w-auto w-full font-semibold uppercase tracking-wide px-6 py-3 rounded-full hover:bg-[#6faa4f] transition-colors duration-200 shadow-md"
            >
              {f("subscribeButton")}
            </button>
          </form>

          <p className="text-xs text-[#888] mt-6">
            {f("subscribeConsent")}&nbsp;
            <Link
              href="/privacy"
              className="underline text-[#c8a25f] hover:text-[#6faa4f] transition-colors"
            >
              {f("privacyLink")}
            </Link>
            .
          </p>
        </div>
      </div>

      {/* 🌿 Декоративний хміль (опціонально) */}
      <div className="absolute inset-0 pointer-events-none">
        {/* <HopsSvgDecor position="bottom-right" size={300} color="#6faa4f" /> */}
      </div>
    </section>
  );
}
