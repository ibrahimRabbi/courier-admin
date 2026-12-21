"use client";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { LEGAL, LEGAL_UI } from "./legalContent";

export default function LegalPage({ kind }: { kind: "terms" | "privacy" }) {
  const { lang } = useLanguage();
  const doc = LEGAL[lang][kind];
  const ui = LEGAL_UI[lang];
  const nf = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US");

  return (
    <section className="py-12 min-[961px]:py-20">
      <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
        <h1 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{doc.title}</h1>
        <p className="mt-3 text-sm text-[var(--muted)]">{doc.updated}</p>
        <p className="mt-5 max-w-[40em] text-[clamp(1rem,1.5vw,1.15rem)] text-[var(--muted)]">{doc.intro}</p>

        <div className="mt-12 grid items-start gap-10 min-[961px]:grid-cols-[260px_minmax(0,1fr)] min-[961px]:gap-16">
          {/* Table of contents */}
          <nav aria-label={ui.toc} className="min-[961px]:sticky min-[961px]:top-24">
            <p className="text-sm font-semibold">{ui.toc}</p>
            <ol className="mt-4 space-y-2.5 border-l border-[var(--line)] text-[15px]">
              {doc.sections.map((s, i) => (
                <li key={s.title}>
                  <a href={`#s${i + 1}`} className="-ml-px block border-l border-transparent pl-4 text-[var(--muted)] transition hover:border-[#7D57C1] hover:text-[#7D57C1]">
                    {nf.format(i + 1)}. {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Content */}
          <article className="min-w-0">
            {doc.sections.map((s, i) => (
              <section key={s.title} id={`s${i + 1}`} className="scroll-mt-24 border-b border-[var(--line)] py-8 first:pt-0">
                <h2 className="text-xl font-semibold tracking-[-0.01em]">
                  {nf.format(i + 1)}. {s.title}
                </h2>
                <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-[var(--muted)]">
                  {s.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                  {s.items.length > 0 && (
                    <ul className="list-disc space-y-2 pl-5 marker:text-[#7D57C1]">
                      {s.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}

            <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 min-[641px]:flex-row min-[641px]:items-center">
              <div>
                <h2 className="text-lg font-semibold">{ui.questions}</h2>
                <p className="mt-1 text-[var(--muted)]">{ui.questionsText}</p>
              </div>
              <Link href="/contact" className="rounded-full bg-[#7D57C1] px-6 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#6c47b0]">
                {ui.contact}
              </Link>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}