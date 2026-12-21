"use client";

import { useLanguage } from "@/context/LanguageContext";

// Dummy brands for the demo. Swap each entry for a real logo later, e.g.
// { name: "Acme", src: "/logos/acme.svg" } and render an <img> instead of <Mark />.
const BRANDS = [
    { name: "Bazarly", mark: "circle" },
    { name: "Shopnil", mark: "square" },
    { name: "Urbanhaat", mark: "triangle" },
    { name: "Nakshi", mark: "diamond" },
    { name: "Fresho", mark: "ring" },
    { name: "Gadgetly", mark: "bars" },
    { name: "Pagebox", mark: "rounded" },
    { name: "Techhaat", mark: "hex" },
] as const;

function Mark({ type }: { type: (typeof BRANDS)[number]["mark"] }) {
    const common = { width: 28, height: 28, viewBox: "0 0 28 28", fill: "currentColor", "aria-hidden": true } as const;
    switch (type) {
        case "circle":
            return <svg {...common}><circle cx="14" cy="14" r="11" /></svg>;
        case "square":
            return <svg {...common}><rect x="4" y="4" width="20" height="20" rx="3" /></svg>;
        case "triangle":
            return <svg {...common}><path d="M14 3l12 21H2z" /></svg>;
        case "diamond":
            return <svg {...common}><path d="M14 2l12 12-12 12L2 14z" /></svg>;
        case "ring":
            return <svg {...common} fill="none" stroke="currentColor" strokeWidth="5"><circle cx="14" cy="14" r="9" /></svg>;
        case "bars":
            return <svg {...common}><rect x="3" y="14" width="5" height="11" rx="1.5" /><rect x="11.5" y="8" width="5" height="17" rx="1.5" /><rect x="20" y="3" width="5" height="22" rx="1.5" /></svg>;
        case "rounded":
            return <svg {...common}><rect x="3" y="3" width="22" height="22" rx="9" /><circle cx="14" cy="14" r="4" fill="var(--bg)" /></svg>;
        case "hex":
            return <svg {...common}><path d="M14 2l10.4 6v12L14 26 3.6 20V8z" /></svg>;
    }
}

function Group({ hidden = false }: { hidden?: boolean }) {
    return (
        <ul className="flex shrink-0 items-center gap-16 pr-16" aria-hidden={hidden || undefined}>
            {BRANDS.map((b) => (
                <li key={b.name} className="flex items-center gap-2.5 text-[var(--muted)] opacity-70 transition hover:text-[var(--ink)] hover:opacity-100">
                    <Mark type={b.mark} />
                    <span className="text-xl font-semibold tracking-[-0.02em] whitespace-nowrap">{b.name}</span>
                </li>
            ))}
        </ul>
    );
}

export default function BrandLogos() {
    const { t } = useLanguage();

    return (
        <section className="py-14 min-[961px]:py-20" aria-label={t.brands.title}>
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                <p className="text-center text-sm font-medium text-[var(--muted)]">{t.brands.title}</p>

                <div className="marquee mt-8 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
                    {/* Two identical groups so the loop is seamless */}
                    <div className="marquee-track flex w-max">
                        <Group />
                        <Group hidden />
                    </div>
                </div>
            </div>
        </section>
    );
}