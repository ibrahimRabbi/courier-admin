"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
    const { t, lang } = useLanguage();
    const a = t.aboutPage;
    const nf = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US", { useGrouping: true });

    const stats = [
        { value: "2019", label: a.founded },
        { value: nf.format(495), label: a.upazilas },
        { value: nf.format(1000), label: a.points },
        { value: nf.format(7500), label: a.people },
    ];

    return (
        <>
            {/* Intro */}
            <section className="py-12 min-[961px]:py-20">
                <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                    <h1 className="max-w-[16ch] text-[clamp(2.4rem,5.4vw,4.2rem)] font-semibold leading-[1.05] tracking-[-0.04em]">{a.title}</h1>
                    <p className="mt-5 max-w-[36em] text-[clamp(1.05rem,1.6vw,1.25rem)] text-[var(--muted)]">{a.lead}</p>
                </div>
            </section>

            {/* Story + stats */}
            <section className="pb-14 min-[961px]:pb-20">
                <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-[18px] min-[521px]:px-6 min-[961px]:grid-cols-[1fr_1fr] min-[961px]:gap-16">
                    <div>
                        <h2 className="text-2xl font-semibold tracking-[-0.02em]">{a.storyTitle}</h2>
                        <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-[var(--muted)]">
                            <p>{a.story1}</p>
                            <p>{a.story2}</p>
                        </div>
                    </div>

                    <dl className="grid grid-cols-2 gap-x-8">
                        {stats.map((s, i) => (
                            <div key={s.label} className={`flex flex-col py-6 ${i < 2 ? "pt-0" : "border-t border-[var(--line)]"}`}>
                                <dd className="order-1 text-[clamp(2.2rem,4.4vw,3.2rem)] font-semibold leading-none tracking-[-0.03em] text-[#7D57C1]">{s.value}</dd>
                                <dt className="order-2 mt-2 text-sm text-[var(--muted)]">{s.label}</dt>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* Values */}
            <section className="pb-14 min-[961px]:pb-20">
                <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                    <h2 className="text-[clamp(1.8rem,3.6vw,2.6rem)] font-semibold tracking-[-0.03em]">{a.valuesTitle}</h2>
                    <ul className="mt-8 grid gap-x-10 gap-y-8 min-[761px]:grid-cols-3">
                        {a.values.map((v) => (
                            <li key={v.title} className="border-t border-[var(--line)] pt-5">
                                <h3 className="text-lg font-semibold">{v.title}</h3>
                                <p className="mt-2 max-w-[34ch] text-[15px] leading-relaxed text-[var(--muted)]">{v.text}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* CTA */}
            <section className="pb-16 min-[961px]:pb-24">
                <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                    <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-7 min-[761px]:flex-row min-[761px]:items-center min-[761px]:p-10">
                        <div>
                            <h2 className="text-2xl font-semibold tracking-[-0.02em]">{a.ctaTitle}</h2>
                            <p className="mt-2 text-[var(--muted)]">{a.ctaText}</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <Link href="/contact" className="rounded-full bg-[#7D57C1] px-6 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#6c47b0]">
                                {a.ctaContact}
                            </Link>
                            <Link href="/rates" className="rounded-full border border-[var(--line)] px-6 py-3 text-[15px] font-semibold transition hover:border-[#7D57C1] hover:text-[#7D57C1]">
                                {a.ctaRates}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}