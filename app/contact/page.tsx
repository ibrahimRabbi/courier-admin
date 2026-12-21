"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

const field =
    "w-full rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-[15px] text-[var(--ink)] outline-none transition placeholder:text-[var(--muted)] focus:border-[#7D57C1] focus:ring-2 focus:ring-[#7D57C1]/20";
const label = "mb-2 block text-sm font-semibold";

export default function ContactPage() {
    const { t } = useLanguage();
    const c = t.contactPage;
    const [sent, setSent] = useState(false);

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        // Demo only: nothing is sent anywhere. Replace with a call to your API route.
        setSent(true);
    }

    const info = [
        { title: c.phone, value: c.phoneValue, href: "tel:01711006214" },
        { title: c.email, value: "contact@banglaraloit.com", href: "mailto:contact@banglaraloit.com" },
        { title: c.office, value: c.officeValue },
        { title: c.hours, value: c.hoursValue },
    ];

    return (
        <section className="py-12 min-[961px]:py-20">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                <h1 className="text-[clamp(2.2rem,5vw,3.6rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{c.title}</h1>
                <p className="mt-4 max-w-[34em] text-[clamp(1rem,1.5vw,1.15rem)] text-[var(--muted)]">{c.lead}</p>

                <div className="mt-10 grid items-start gap-8 min-[961px]:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] min-[961px]:gap-12">
                    {/* Form */}
                    <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] min-[521px]:p-7">
                        {sent ? (
                            <div className="py-8 text-center" role="status">
                                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#7D57C1]/10 text-[#7D57C1]">
                                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <path d="M5 12l5 5L20 7" />
                                    </svg>
                                </span>
                                <h2 className="mt-5 text-2xl font-semibold tracking-[-0.02em]">{c.thanksTitle}</h2>
                                <p className="mx-auto mt-2 max-w-[30em] text-[var(--muted)]">{c.thanksText}</p>
                                <button type="button" onClick={() => setSent(false)} className="mt-6 rounded-full border border-[var(--line)] px-6 py-3 text-sm font-semibold transition hover:border-[#7D57C1] hover:text-[#7D57C1]">
                                    {c.another}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={onSubmit} className="space-y-5">
                                <div className="grid gap-5 min-[641px]:grid-cols-2">
                                    <div>
                                        <label htmlFor="name" className={label}>{c.name}</label>
                                        <input id="name" name="name" required autoComplete="name" className={field} />
                                    </div>
                                    <div>
                                        <label htmlFor="phone" className={label}>{c.phone}</label>
                                        <input id="phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="01XXX-XXXXXX" className={field} />
                                    </div>
                                </div>

                                <div className="grid gap-5 min-[641px]:grid-cols-2">
                                    <div>
                                        <label htmlFor="email" className={label}>
                                            {c.email} <span className="font-normal text-[var(--muted)]">({c.optional})</span>
                                        </label>
                                        <input id="email" name="email" type="email" autoComplete="email" className={field} />
                                    </div>
                                    <div>
                                        <label htmlFor="topic" className={label}>{c.topic}</label>
                                        <div className="relative">
                                            <select id="topic" name="topic" defaultValue={c.topics[0]} className={`${field} appearance-none pr-10`}>
                                                {c.topics.map((x) => (
                                                    <option key={x} value={x}>{x}</option>
                                                ))}
                                            </select>
                                            <svg className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-[var(--muted)]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                                <path d="M6 9l6 6 6-6" />
                                            </svg>
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="message" className={label}>{c.message}</label>
                                    <textarea id="message" name="message" rows={5} required className={`${field} resize-y`} />
                                </div>

                                <button type="submit" className="rounded-full bg-[#7D57C1] px-7 py-3.5 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#6c47b0]">
                                    {c.send}
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Info */}
                    <ul className="space-y-0">
                        {info.map((i, idx) => (
                            <li key={i.title} className={`py-5 ${idx === 0 ? "pt-0" : "border-t border-[var(--line)]"}`}>
                                <p className="text-sm text-[var(--muted)]">{i.title}</p>
                                {i.href ? (
                                    <Link href={i.href} className="mt-1 inline-block text-lg font-semibold transition hover:text-[#7D57C1]">{i.value}</Link>
                                ) : (
                                    <p className="mt-1 text-lg font-semibold">{i.value}</p>
                                )}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}