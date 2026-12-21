"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const ICONS = [
    // Book: calendar with check
    <g key="book">
        <rect x="3" y="4" width="18" height="17" rx="2" />
        <path d="M16 2v4M8 2v4M3 10h18M9 16l2 2 4-4" />
    </g>,
    // Pickup: arrow up into tray
    <g key="pickup">
        <path d="M12 12V3M8 7l4-4 4 4" />
        <path d="M4 13v6a2 2 0 002 2h12a2 2 0 002-2v-6" />
    </g>,
    // Transit: truck
    <g key="transit">
        <path d="M2 6h12v10H2zM14 10h4l3 3v3h-7" />
        <circle cx="6" cy="18" r="2" />
        <circle cx="17" cy="18" r="2" />
    </g>,
    // Delivery: home with check
    <g key="delivery">
        <path d="M3 11l9-8 9 8v10H3z" />
        <path d="M9 15l2 2 4-4" />
    </g>,
];

export default function HowItWorks() {
    const { t } = useLanguage();
    const steps = t.how.steps;
    const last = steps.length - 1;

    return (
        <section id="how-it-works" className="py-16 min-[961px]:py-24">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                {/* Heading */}
                <div className="max-w-[680px] min-[961px]:mx-auto min-[961px]:text-center">
                    <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                        {t.how.title}
                    </h2>
                    <p className="mt-4 text-[clamp(1rem,1.4vw,1.1rem)] text-[var(--muted)]">{t.how.lead}</p>
                </div>

                {/* Steps */}
                <ol className="relative mt-14 grid gap-y-10 min-[961px]:mt-16 min-[961px]:grid-cols-4">
                    {/* Mobile: vertical dashed line */}
                    <div
                        aria-hidden="true"
                        className="absolute top-8 bottom-8 left-8 w-px -translate-x-1/2 bg-[repeating-linear-gradient(180deg,color-mix(in_srgb,var(--muted)_45%,transparent)_0_8px,transparent_8px_16px)] min-[961px]:hidden"
                    />
                    {/* Desktop: horizontal dashed route with travelling dot */}
                    <div
                        aria-hidden="true"
                        className="absolute top-8 right-[12.5%] left-[12.5%] hidden h-0.5 -translate-y-1/2 bg-[repeating-linear-gradient(90deg,color-mix(in_srgb,var(--muted)_45%,transparent)_0_8px,transparent_8px_16px)] min-[961px]:block"
                    >
                        <span className="travel-dot absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-[#7D57C1] shadow-[0_0_12px_3px_rgba(125,87,193,.45)]" />
                    </div>

                    {steps.map((step, i) => {
                        const isLast = i === last;
                        return (
                            <li
                                key={step.title}
                                className="relative z-10 flex gap-5 min-[961px]:flex-col min-[961px]:items-center min-[961px]:px-3 min-[961px]:text-center"
                            >
                                {/* Icon + step number */}
                                <div className="relative h-16 w-16 shrink-0">
                                    <span
                                        className={`grid h-16 w-16 place-items-center rounded-2xl border ${isLast
                                            ? "border-[#7D57C1] bg-[#7D57C1] text-white shadow-[0_10px_24px_-8px_rgba(125,87,193,.7)]"
                                            : "border-[var(--line)] bg-[var(--surface)] text-[#7D57C1] shadow-[var(--shadow)]"
                                            }`}
                                    >
                                        <svg
                                            width="28"
                                            height="28"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.7"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            {ICONS[i]}
                                        </svg>
                                    </span>
                                    <span className="absolute -top-2 -right-2 grid h-6 w-6 place-items-center rounded-full bg-[var(--ink)] text-xs font-bold text-[var(--bg)] ring-2 ring-[var(--bg)]">
                                        {i + 1}
                                    </span>
                                </div>

                                {/* Text */}
                                <div className="min-[961px]:mt-6">
                                    <h3 className="text-xl font-semibold tracking-[-0.01em]">{step.title}</h3>
                                    <p className="mt-2 max-w-[32ch] text-[15px] leading-relaxed text-[var(--muted)] min-[961px]:mx-auto">
                                        {step.text}
                                    </p>
                                    <span className="mt-4 inline-block rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1 text-xs text-[var(--muted)]">
                                        {step.tag}
                                    </span>
                                </div>
                            </li>
                        );
                    })}
                </ol>

                {/* CTA */}
                <div className="mt-14 flex min-[961px]:mt-16 min-[961px]:justify-center">
                    <Link
                        href="https://marchent-panal.vercel.app/add-parcel"
                        className="rounded-full bg-[#7D57C1] px-7 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#6c47b0]"
                    >
                        {t.how.cta}
                    </Link>
                </div>
            </div>
        </section>
    );
}