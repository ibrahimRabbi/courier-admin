"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import HeroArt from "./HeroArt";

const chip =
  "rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-[13px] text-[var(--muted)]";

export default function Hero() {
  const { t } = useLanguage();
  const router = useRouter();
  const [value, setValue] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const input = value.trim();
    if (!input) return;
    // Accept either a full tracking link or a bare code
    const code = input.split("/").filter(Boolean).pop() ?? input;
    router.push(`/track/${encodeURIComponent(code)}`); // TODO: create app/track/[code]/page.tsx
  }

  return (
    <section
      id="track"
      className="relative overflow-hidden pt-10 pb-14 min-[961px]:pt-14 min-[961px]:pb-[72px]
        bg-[repeating-linear-gradient(115deg,transparent_0_180px,color-mix(in_srgb,var(--line)_55%,transparent)_180px_181px)]"
    >
      <div className="mx-auto grid w-full max-w-[1240px] grid-cols-1 items-center gap-8 px-[18px] min-[521px]:px-6 min-[961px]:grid-cols-[1.1fr_0.9fr] min-[961px]:gap-10">
        <div>
          <h1 className="text-[clamp(2.6rem,6.2vw,5rem)] font-semibold leading-[1.05] tracking-[-0.04em] min-[961px]:max-w-[11ch]">
            {t.hero.title} <em className="not-italic text-[#7D57C1]">{t.hero.accent}</em>
          </h1>

          <p className="mt-6 max-w-[30em] text-[clamp(1rem,1.5vw,1.15rem)] text-[var(--muted)]">
            {t.hero.lead}
          </p>

          <form
            onSubmit={onSubmit}
            className="mt-8 flex max-w-[520px] items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] py-2 pr-2 pl-[18px] shadow-[var(--shadow)] focus-within:border-[#7D57C1] min-[521px]:pl-6"
          >
            <input
              type="text"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder={t.hero.placeholder}
              aria-label={t.hero.placeholder}
              autoComplete="off"
              className="min-w-0 flex-1 border-0 bg-transparent py-2.5 text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
            />
            <button
              type="submit"
              className="cursor-pointer whitespace-nowrap rounded-full bg-[#7D57C1] px-5 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#6c47b0] min-[521px]:px-[26px] min-[521px]:py-[13px]"
            >
              {t.hero.track}
            </button>
          </form>

          <p className="mt-3.5 text-[13px] text-[var(--muted)]">
            {t.hero.hint}{" "}
            <Link
              href="/quote"
              className="mt-1 inline-block border-b border-[var(--muted)] text-[var(--ink)] min-[521px]:mt-0 min-[521px]:ml-2.5"
            >
              {t.hero.send}
            </Link>
          </p>

          <div className="mt-7 flex flex-wrap gap-2.5">
            <span className={chip}><b className="font-bold text-[var(--ink)]">495</b> {t.hero.upazilas}</span>
            <span className={chip}><b className="font-bold text-[var(--ink)]">1,000</b> {t.hero.points}</span>
            <span className={chip}><b className="font-bold text-[var(--ink)]">7,500</b> {t.hero.personnel}</span>
          </div>
        </div>

        <div className="grid place-items-center">
          <div className="w-full max-w-[380px] min-[961px]:max-w-[480px]">
            <HeroArt />
          </div>
        </div>
      </div>
    </section>
  );
}