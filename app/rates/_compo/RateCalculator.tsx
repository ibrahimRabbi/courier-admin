"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { DHAKA_ID, DISTRICTS, DIVISIONS } from "./rateData";
import { MAX_WEIGHT, REMOTE_FEE, SERVICES, SIZES, quote, type Service, type Size } from "./rate";

const field =
    "w-full appearance-none rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[15px] text-[var(--ink)] outline-none transition focus:border-[#7D57C1] focus:ring-2 focus:ring-[#7D57C1]/20";
const label = "mb-2 block text-sm font-semibold";
const card = "rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] min-[521px]:p-7";

const byId = Object.fromEntries(DISTRICTS.map((d) => [d.id, d]));

function LocationSelect({ id, text, value, onChange, lang }: { id: string; text: string; value: string; onChange: (v: string) => void; lang: string }) {
    return (
        <div>
            <label htmlFor={id} className={label}>{text}</label>
            <div className="relative">
                <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${field} pr-10`}>
                    {DIVISIONS.map((dv) => (
                        <optgroup key={dv.id} label={lang === "bn" ? dv.bn : dv.name}>
                            {DISTRICTS.filter((d) => d.division === dv.id).map((d) => (
                                <option key={d.id} value={d.id}>
                                    {lang === "bn" ? d.bn : d.name}
                                    {d.remote ? " *" : ""}
                                </option>
                            ))}
                        </optgroup>
                    ))}
                </select>
                <svg className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[var(--muted)]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9l6 6 6-6" />
                </svg>
            </div>
        </div>
    );
}

export default function RateCalculator() {
    const { t, lang } = useLanguage();
    const r = t.rates;
    const nf = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US");
    const tk = (n: number) => `৳${nf.format(n)}`;
    const name = (id: string) => (lang === "bn" ? byId[id].bn : byId[id].name);

    const [pickup, setPickup] = useState(DHAKA_ID);
    const [drop, setDrop] = useState(DHAKA_ID);
    const [weightStr, setWeightStr] = useState("1");
    const [size, setSize] = useState<Size>("small");
    const [serviceSel, setServiceSel] = useState<Service>("standard");

    const parsed = parseFloat(weightStr);
    const weight = Math.min(MAX_WEIGHT, Math.max(0.5, Number.isFinite(parsed) ? parsed : 0.5));

    const zone = pickup === DHAKA_ID && drop === DHAKA_ID ? "inside" : "outside";
    const remoteEnds = ((byId[pickup].remote ? 1 : 0) + (byId[drop].remote ? 1 : 0)) as 0 | 1 | 2;
    const sameDayOk = zone === "inside";
    const service: Service = !sameDayOk && serviceSel === "sameday" ? "standard" : serviceSel;

    const q = quote({ zone, weight, size, remoteEnds, service });

    const step = (delta: number) => setWeightStr(String(Math.min(MAX_WEIGHT, Math.max(0.5, weight + delta))));

    const eta =
        q.days[1] === 0
            ? r.today
            : `${q.days[0] === q.days[1] ? nf.format(q.days[0]) : `${nf.format(q.days[0])}–${nf.format(q.days[1])}`} ${q.days[1] === 1 ? r.day : r.days
            }`;

    const rows = [
        { k: "base", label: r.breakdown.base, value: q.base },
        { k: "weight", label: `${r.breakdown.weight} (${nf.format(q.billableKg)} ${r.kg})`, value: q.weightFee },
        { k: "size", label: r.breakdown.size, value: q.sizeFee },
        { k: "remote", label: r.breakdown.remote, value: q.remoteFee },
        { k: "service", label: r.breakdown.service, value: q.serviceFee },
    ].filter((row) => row.k === "base" || row.value > 0);

    return (
        <section className="py-12 min-[961px]:py-10">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                {/* Header */}
                <div className="max-w-[720px]">
                    <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em]">{r.title}</h1>
                    <p className="mt-4 text-lg text-[var(--muted)]">{r.lead}</p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                        <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--muted)]">
                            {r.inside} {r.from} <b className="text-[var(--ink)]">{tk(60)}</b>
                        </span>
                        <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--muted)]">
                            {r.outside} {r.from} <b className="text-[var(--ink)]">{tk(110)}</b>
                        </span>
                    </div>
                </div>

                <div className="mt-10 grid items-start gap-6 min-[961px]:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] min-[961px]:gap-8">
                    {/* ---------- Form ---------- */}
                    <form className={`${card} space-y-8`} onSubmit={(e) => e.preventDefault()}>
                        {/* Locations */}
                        <div className="grid items-end gap-3 min-[641px]:grid-cols-[1fr_auto_1fr]">
                            <LocationSelect id="pickup" text={r.pickup} value={pickup} onChange={setPickup} lang={lang} />
                            <button
                                type="button"
                                onClick={() => { setPickup(drop); setDrop(pickup); }}
                                aria-label={r.swap}
                                className="mx-auto grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] text-[var(--muted)] transition hover:border-[#7D57C1] hover:text-[#7D57C1]"
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="rotate-90 min-[641px]:rotate-0">
                                    <path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" />
                                </svg>
                            </button>
                            <LocationSelect id="drop" text={r.drop} value={drop} onChange={setDrop} lang={lang} />
                        </div>
                        <p className="-mt-5 text-xs text-[var(--muted)]">* {r.remoteLegend}</p>

                        {/* Weight */}
                        <div>
                            <label htmlFor="weight" className={label}>{r.weight}</label>
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="flex items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] focus-within:border-[#7D57C1] focus-within:ring-2 focus-within:ring-[#7D57C1]/20">
                                    <button type="button" onClick={() => step(-0.5)} aria-label={r.decrease} className="grid h-12 w-12 place-items-center text-xl text-[var(--muted)] hover:text-[#7D57C1]">−</button>
                                    <input
                                        id="weight"
                                        type="text"
                                        inputMode="decimal"
                                        value={weightStr}
                                        onChange={(e) => setWeightStr(e.target.value.replace(/[^0-9.]/g, ""))}
                                        onBlur={() => setWeightStr(String(weight))}
                                        className="w-16 bg-transparent text-center text-[17px] font-semibold outline-none"
                                    />
                                    <span className="pr-1 text-sm text-[var(--muted)]">{r.kg}</span>
                                    <button type="button" onClick={() => step(0.5)} aria-label={r.increase} className="grid h-12 w-12 place-items-center text-xl text-[var(--muted)] hover:text-[#7D57C1]">+</button>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {[1, 2, 5, 10].map((w) => (
                                        <button
                                            key={w}
                                            type="button"
                                            onClick={() => setWeightStr(String(w))}
                                            className={`rounded-full border px-3.5 py-1.5 text-sm transition ${weight === w ? "border-[#7D57C1] bg-[#7D57C1]/10 text-[#7D57C1]" : "border-[var(--line)] text-[var(--muted)] hover:border-[#7D57C1]"
                                                }`}
                                        >
                                            {nf.format(w)} {r.kg}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <p className="mt-2 text-xs text-[var(--muted)]">{r.weightHint}</p>
                        </div>

                        {/* Size */}
                        <fieldset>
                            <legend className={label}>{r.size}</legend>
                            <div className="grid grid-cols-2 gap-3 min-[641px]:grid-cols-4">
                                {SIZES.map((s, i) => (
                                    <label key={s} className="cursor-pointer">
                                        <input type="radio" name="size" value={s} checked={size === s} onChange={() => setSize(s)} className="peer sr-only" />
                                        <span className="flex h-full flex-col gap-2 rounded-2xl border border-[var(--line)] p-4 transition peer-checked:border-[#7D57C1] peer-checked:bg-[#7D57C1]/5 peer-focus-visible:ring-2 peer-focus-visible:ring-[#7D57C1]/40 hover:border-[#7D57C1]/60">
                                            <svg width={16 + i * 6} height={16 + i * 6} viewBox="0 0 24 24" fill="none" stroke="#7D57C1" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v8" />
                                            </svg>
                                            <span className="text-sm font-semibold">{r.sizes[s].title}</span>
                                            <span className="text-xs leading-snug text-[var(--muted)]">{r.sizes[s].text}</span>
                                        </span>
                                    </label>
                                ))}
                            </div>
                        </fieldset>

                        {/* Service */}
                        <fieldset>
                            <legend className={label}>{r.service}</legend>
                            <div className="grid gap-3 min-[641px]:grid-cols-3">
                                {SERVICES.map((s) => {
                                    const disabled = s === "sameday" && !sameDayOk;
                                    return (
                                        <label key={s} className={disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}>
                                            <input type="radio" name="service" value={s} disabled={disabled} checked={service === s} onChange={() => setServiceSel(s)} className="peer sr-only" />
                                            <span className="flex h-full flex-col gap-1 rounded-2xl border border-[var(--line)] p-4 transition peer-checked:border-[#7D57C1] peer-checked:bg-[#7D57C1]/5 peer-focus-visible:ring-2 peer-focus-visible:ring-[#7D57C1]/40">
                                                <span className="text-sm font-semibold">{r.services[s].title}</span>
                                                <span className="text-xs leading-snug text-[var(--muted)]">{r.services[s].text}</span>
                                            </span>
                                        </label>
                                    );
                                })}
                            </div>
                            {!sameDayOk && <p className="mt-2 text-xs text-[var(--muted)]">{r.sameDayOnly}</p>}
                        </fieldset>
                    </form>

                    {/* ---------- Result ---------- */}
                    <aside className={`${card} min-[961px]:sticky min-[961px]:top-24`} aria-live="polite">
                        <p className="text-sm font-medium text-[var(--muted)]">{r.estimate}</p>
                        <p className="mt-1 text-[clamp(3rem,6vw,4.2rem)] font-semibold leading-none tracking-[-0.04em] text-[#7D57C1]">{tk(q.total)}</p>

                        <p className="mt-4 text-[15px] font-medium">
                            {name(pickup)} <span className="text-[var(--muted)]">→</span> {name(drop)}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2 text-xs">
                            <span className="rounded-full border border-[var(--line)] px-3 py-1 text-[var(--muted)]">{zone === "inside" ? r.inside : r.outside}</span>
                            {remoteEnds > 0 && <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-amber-700 dark:text-amber-400">{r.remoteNote}</span>}
                        </div>

                        <dl className="mt-6 divide-y divide-[var(--line)] border-y border-[var(--line)] text-sm">
                            {rows.map((row) => (
                                <div key={row.k} className="flex items-center justify-between py-3">
                                    <dt className="text-[var(--muted)]">{row.label}</dt>
                                    <dd className="font-medium">{tk(row.value)}</dd>
                                </div>
                            ))}
                            <div className="flex items-center justify-between py-3">
                                <dt className="font-semibold">{r.breakdown.total}</dt>
                                <dd className="font-semibold">{tk(q.total)}</dd>
                            </div>
                        </dl>

                        <div className="mt-5 flex items-center justify-between text-sm">
                            <span className="text-[var(--muted)]">{r.delivery}</span>
                            <span className="font-medium">{eta}</span>
                        </div>

                        <Link href="/quote" className="mt-6 flex w-full items-center justify-center rounded-full bg-[#7D57C1] px-6 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#6c47b0]">
                            {r.book}
                        </Link>
                        <p className="mt-3 text-center text-xs text-[var(--muted)]">{r.disclaimer}</p>
                    </aside>
                </div>
            </div>
        </section>
    );
}