"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const heading = "text-sm font-semibold";
const link = "text-[15px] text-[var(--muted)] transition hover:text-[#7D57C1]";

const SOCIALS = [
    {
        name: "Facebook",
        href: "https://facebook.com",
        icon: <path d="M14 8h2.5V5H14a3.5 3.5 0 00-3.5 3.5V11H8v3h2.5v7h3v-7H16l.5-3h-3V8.8c0-.5.2-.8.8-.8z" fill="currentColor" stroke="none" />,
    },
    {
        name: "LinkedIn",
        href: "https://linkedin.com",
        icon: <path d="M6 9h3v10H6zM7.5 4.5a1.7 1.7 0 110 3.4 1.7 1.7 0 010-3.4zM11 9h2.9v1.4c.5-.9 1.6-1.6 3.1-1.6 3 0 3.5 2 3.5 4.5V19h-3v-5c0-1.2 0-2.7-1.7-2.7S14 12.6 14 13.9V19h-3z" fill="currentColor" stroke="none" />,
    },
    {
        name: "Instagram",
        href: "https://instagram.com",
        icon: (
            <>
                <rect x="4" y="4" width="16" height="16" rx="4.5" />
                <circle cx="12" cy="12" r="3.6" />
                <circle cx="16.8" cy="7.2" r="0.6" fill="currentColor" />
            </>
        ),
    },
];

export default function Footer() {
    const { t } = useLanguage();
    const f = t.footer;

    const columns = [
        {
            title: f.services,
            links: [
                { label: f.track, href: "/#track" },
                { label: f.rates, href: "/rates" },
                { label: f.coverage, href: "/coverage" },
            ],
        },
        {
            title: f.business,
            links: [
                { label: f.merchantSignUp, href: "https://marchent-panal.vercel.app/signup" },
                { label: f.merchantSignIn, href: "https://marchent-panal.vercel.app/login" },
                { label: f.moderatorSignIn, href: "https://marchent-panal.vercel.app/login" },
                { label: f.businessLink, href: "https://marchent-panal.vercel.app/add-parcel" },
            ],
        },
        {
            title: f.company,
             links: [
        { label: f.about, href: "/about" },
        { label: f.contact, href: "/contact" },
        { label: f.terms, href: "/terms" },
        { label: f.termsAlt, href: "/terms", switchLang: true },
        { label: f.privacy, href: "/privacy-policy" },
      ],
        },
    ];

    return (
        <footer className="border-t border-[var(--line)] bg-[var(--bg)]">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] pt-14 min-[521px]:px-6">
                <div className="grid gap-10 min-[641px]:grid-cols-3 min-[961px]:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
                    {/* Brand */}
                    <div className="min-[641px]:col-span-3 min-[961px]:col-span-1">
                        <Link href="/" className="flex w-fit items-center gap-2 text-xl font-bold tracking-[-0.02em]" aria-label="MyCourier home">
                            <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
                                <path d="M4 4h14l6 6v14H10L4 18z" fill="#7D57C1" />
                                <path d="M4 4l20 20" stroke="var(--bg)" strokeWidth="2.5" />
                            </svg>
                            MyCourier
                        </Link>
                        <p className="mt-5 max-w-[16em] text-[15px] leading-relaxed text-[var(--muted)]">{f.tagline}</p>

                        {/* App badges (dummy buttons, swap for the official badge images) */}
                        <div className="mt-5 flex flex-wrap gap-3">
                            {[f.appStore, f.googlePlay].map((b) => (
                                <a
                                    key={b.small}
                                    href="#"
                                    className="flex items-center gap-2.5 rounded-xl bg-[var(--ink)] px-3.5 py-2 text-[var(--bg)] transition hover:opacity-85"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                        <rect x="6" y="2" width="12" height="20" rx="2.5" />
                                        <path d="M11 18h2" />
                                    </svg>
                                    <span className="leading-tight">
                                        <span className="block text-[10px] opacity-75">{b.small}</span>
                                        <span className="block text-sm font-semibold">{b.big}</span>
                                    </span>
                                </a>
                            ))}
                        </div>

                        {/* Social */}
                        <div className="mt-6 flex gap-3">
                            {SOCIALS.map((s) => (
                                <a
                                    key={s.name}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.name}
                                    className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] transition hover:border-[#7D57C1] hover:text-[#7D57C1]"
                                >
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                                        {s.icon}
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {columns.map((col) => (
                        <nav key={col.title} aria-label={col.title}>
                            <h3 className={heading}>{col.title}</h3>
                            <ul className="mt-5 space-y-3.5">
                                {col.links.map((l) => (
                                    <li key={l.label}>
                                        <Link href={l.href} className={link}>{l.label}</Link>
                                    </li>
                                ))}
                            </ul>
                        </nav>
                    ))}

                    {/* Office */}
                    <div>
                        <h3 className={heading}>{f.office}</h3>
                        <address className="mt-5 text-[15px] leading-relaxed text-[var(--muted)] not-italic">
                            {f.address}
                            <br />
                            <Link href="mailto:contact@banglaraloit.com" className="text-[var(--ink)] transition hover:text-[#7D57C1]">
                                contact@banglaraloit.com
                            </Link>
                            <br />
                            {f.hotline}{" "}
                            <Link href="tel:+880 1711-006214" className="font-medium text-[var(--ink)] transition hover:text-[#7D57C1]">
                                {f.hotlineNumber}
                            </Link>
                        </address>
                    </div>
                </div>

                <div className="mt-12 border-t border-[var(--line)] py-6 text-sm text-[var(--muted)]">
                    © 2026 {f.company_name}
                </div>
            </div>
        </footer>
    );
}