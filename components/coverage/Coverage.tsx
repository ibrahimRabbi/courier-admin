"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";
import { HUBS, MAP_OUTLINE, MAP_VIEWBOX, UPAZILA_POINTS } from "@/lib/map";

const BRAND = "#7D57C1";
const BRAND_LIGHT = "#9a7bdc";
const AMBER = "#f5a524";

export default function Coverage() {
    const { t, lang } = useLanguage();
    const { width, height } = MAP_VIEWBOX;

    return (
        <section id="coverage" className="bg-[#0f1412] py-16 text-white min-[961px]:py-24">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                {/* Heading row */}
                <div className="flex flex-col gap-5 min-[961px]:flex-row min-[961px]:items-start min-[961px]:justify-between">
                    <h2 className="font-semibold text-5xl">
                        {t.coverage.title}
                    </h2>
                    <p className="max-w-[26em] text-[15px] leading-relaxed text-white/60 min-[961px]:mt-3">
                        {t.coverage.lead}
                    </p>
                </div>

                <div className="mt-10 grid items-center gap-10 min-[961px]:mt-12 min-[961px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] min-[961px]:gap-16">
                    {/* Map card */}
                    <div>
                        <div className="relative mx-auto max-w-[520px] rounded-[28px] border border-white/10 bg-[#161d1a] p-5 min-[521px]:p-6 min-[961px]:mx-0">
                            <span className="absolute top-5 left-5 z-10 inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#0f1412] px-3 py-2 text-xs font-medium min-[521px]:top-6 min-[521px]:left-6">
                                <span className="relative flex h-1.5 w-1.5">
                                    <span className="live-ping absolute inline-flex h-full w-full rounded-full" style={{ background: BRAND_LIGHT }} />
                                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full" style={{ background: BRAND_LIGHT }} />
                                </span>
                                {t.coverage.live}
                            </span>

                            <svg
                                viewBox={`0 0 ${width} ${height}`}
                                role="img"
                                aria-label={t.coverage.mapLabel}
                                className="mx-auto mt-4 block h-auto w-full max-w-[420px]"
                            >
                                <path d={MAP_OUTLINE} fill="#1b2420" stroke="#2c3832" strokeWidth="1" strokeLinejoin="round" />

                                {UPAZILA_POINTS.map(([x, y], i) => (
                                    <circle key={i} cx={x} cy={y} r="1.4" fill={BRAND_LIGHT} opacity="0.75" />
                                ))}

                                {HUBS.map((h, i) => {
                                    const isCapital = i === 0;
                                    return (
                                        <g key={h.name}>
                                            <title>{lang === "bn" ? h.bn : h.name}</title>
                                            <circle
                                                cx={h.x}
                                                cy={h.y}
                                                r={isCapital ? 13 : 10}
                                                fill="none"
                                                stroke={AMBER}
                                                strokeWidth="1"
                                                opacity="0.55"
                                                className="hub-ring"
                                            />
                                            <circle cx={h.x} cy={h.y} r="3" fill={AMBER} />
                                            {isCapital && <circle cx={h.x} cy={h.y} r="5.5" fill={BRAND} stroke="#0f1412" strokeWidth="1.5" />}
                                        </g>
                                    );
                                })}
                            </svg>

                            <p className="mt-4 text-[11px] leading-snug text-white/35">{t.coverage.note}</p>
                        </div>

                        <Link
                            href="/coverage"
                            className="group mx-auto mt-6 flex w-fit items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium transition hover:border-white/40 min-[961px]:mx-0"
                        >
                            {t.coverage.button}
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                className="transition group-hover:translate-x-0.5"
                            >
                                <path d="M5 12h14M13 6l6 6-6 6" />
                            </svg>
                        </Link>
                    </div>

                    {/* Stats */}
                    <dl className="grid grid-cols-2 gap-x-8 min-[521px]:gap-x-12">
                        {t.coverage.stats.map((s, i) => (
                            <div
                                key={s.label}
                                className={`flex flex-col py-6 min-[961px]:py-7 ${i >= 2 ? "border-t border-white/10" : ""} ${i < 2 ? "pt-0" : ""}`}
                            >
                                <dt className="order-2 mt-1 text-sm text-white/55">{s.label}</dt>
                                <dd
                                    className={`order-1 font-semibold leading-none tracking-[-0.03em] ${i < 2 ? "text-[clamp(2.4rem,5vw,3.6rem)]" : "text-[clamp(2rem,3.6vw,2.6rem)]"
                                        }`}
                                >
                                    {s.value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    );
}