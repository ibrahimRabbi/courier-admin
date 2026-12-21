"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { HUBS, MAP_OUTLINE, MAP_VIEWBOX } from "@/lib/map";
import { UPAZILAS } from "./CoverageData";
import { BRANCHES } from "./LocationData";
import { DISTRICTS, DIVISIONS } from "@/app/rates/_compo/rateData";
import { quote } from "@/app/rates/_compo/rate";

const AMBER = "#f5a524";
const divById = Object.fromEntries(DIVISIONS.map((d) => [d.id, d]));

// Per-district upazila count and map centre, worked out once
const COUNTS: number[] = new Array(DISTRICTS.length).fill(0);
const CENTERS: [number, number][] = DISTRICTS.map(() => [0, 0]);
for (const [, , d, x, y] of UPAZILAS) {
    COUNTS[d]++;
    CENTERS[d][0] += x;
    CENTERS[d][1] += y;
}
CENTERS.forEach((c, i) => {
    c[0] /= COUNTS[i];
    c[1] /= COUNTS[i];
});

const DHAKA_IDX = DISTRICTS.findIndex((d) => d.id === "dhaka");
const hubOf = (di: number) => HUBS.find((h) => h.name === divById[DISTRICTS[di].division].name)!;

type Item = { kind: "d"; i: number } | { kind: "u"; i: number };

export default function CoverageExplorer() {
    const { t, lang } = useLanguage();
    const c = t.coveragePage;
    const nf = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US");
    const bn = lang === "bn";

    const [query, setQuery] = useState("");
    const [division, setDivision] = useState("all");
    const [sel, setSel] = useState(DHAKA_IDX);
    const [upz, setUpz] = useState<number | null>(null);

    const dn = (i: number) => (bn ? DISTRICTS[i].bn : DISTRICTS[i].name);
    const un = (i: number) => (bn ? UPAZILAS[i][1] : UPAZILAS[i][0]);

    const items = useMemo<Item[]>(() => {
        const raw = query.trim();
        const q = raw.toLowerCase();
        if (!q) {
            return DISTRICTS.flatMap((d, i) => (division === "all" || d.division === division ? [{ kind: "d" as const, i }] : []));
        }
        const out: Item[] = [];
        DISTRICTS.forEach((d, i) => {
            if (d.name.toLowerCase().includes(q) || d.bn.includes(raw)) out.push({ kind: "d", i });
        });
        UPAZILAS.forEach((u, i) => {
            if (out.length < 40 && (u[0].toLowerCase().includes(q) || u[1].includes(raw))) out.push({ kind: "u", i });
        });
        return out;
    }, [query, division]);

    const district = DISTRICTS[sel];
    const hub = hubOf(sel);
    const remoteEnds = district.remote ? 1 : 0;
    const days = quote({ zone: district.id === "dhaka" ? "inside" : "outside", weight: 1, size: "small", remoteEnds, service: "standard" }).days;
    const eta = `${days[0] === days[1] ? nf.format(days[0]) : `${nf.format(days[0])}–${nf.format(days[1])}`} ${c.days}`;

    const services = [c.svc.home, ...(district.remote ? [] : [c.svc.pickup]), c.svc.cod, ...(district.remote ? [] : [c.svc.express])];

    function pick(item: Item) {
        if (item.kind === "d") {
            setSel(item.i);
            setUpz(null);
        } else {
            setSel(UPAZILAS[item.i][2]);
            setUpz(item.i);
        }
    }

    const { width, height } = MAP_VIEWBOX;
    const [cx, cy] = CENTERS[sel];
    const labelX = Math.min(width - 50, Math.max(50, cx));

    const chipBase = "shrink-0 rounded-full border px-4 py-2 text-sm transition";
    const chipOn = "border-[#7D57C1] bg-[#7D57C1] text-white";
    const chipOff = "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[#7D57C1]";

    return (
        <section className="py-12 min-[961px]:py-10">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                {/* Header */}
                <div className="max-w-[720px]">
                    <h1 className="text-4xl font-semibold leading-[1.05] tracking-[-0.035em]">{c.title}</h1>
                    <p className="mt-4 text-[clamp(1rem,1.5vw,1.15rem)] text-[var(--muted)]">{c.lead}</p>
                    <div className="mt-6 flex flex-wrap gap-2.5">
                        {[
                            [64, c.districts],
                            [495, c.upazilas],
                            [HUBS.length, c.hubs],
                            [BRANCHES.length, c.branches],
                        ].map(([n, label]) => (
                            <span key={label as string} className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm text-[var(--muted)]">
                                <b className="text-[var(--ink)]">{nf.format(n as number)}</b> {label}
                            </span>
                        ))}
                    </div>
                </div>

                <div className="mt-10 grid items-start gap-8 min-[961px]:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] min-[961px]:gap-10">
                    {/* ---------- Left: search, list, detail ---------- */}
                    <div className="min-w-0">
                        {/* Search */}
                        <div className="flex items-center gap-3 rounded-full border border-[var(--line)] bg-[var(--surface)] py-1.5 pr-2 pl-5 shadow-[var(--shadow)] focus-within:border-[#7D57C1]">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="shrink-0 text-[var(--muted)]" aria-hidden="true">
                                <circle cx="11" cy="11" r="7" />
                                <path d="M20 20l-3.5-3.5" />
                            </svg>
                            <input
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={c.search}
                                aria-label={c.search}
                                autoComplete="off"
                                className="min-w-0 flex-1 bg-transparent py-3 text-[15px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
                            />
                            {query && (
                                <button type="button" onClick={() => setQuery("")} aria-label={c.clear} className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[var(--muted)] hover:bg-[var(--line)]">
                                    ✕
                                </button>
                            )}
                        </div>

                        {/* Division chips (hidden while searching) */}
                        {!query.trim() && (
                            <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
                                <button type="button" onClick={() => setDivision("all")} className={`${chipBase} ${division === "all" ? chipOn : chipOff}`}>
                                    {c.all}
                                </button>
                                {DIVISIONS.map((dv) => (
                                    <button key={dv.id} type="button" onClick={() => setDivision(dv.id)} className={`${chipBase} ${division === dv.id ? chipOn : chipOff}`}>
                                        {bn ? dv.bn : dv.name}
                                    </button>
                                ))}
                            </div>
                        )}

                        {/* Results */}
                        <ul className="mt-4 max-h-[320px] overflow-y-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-2">
                            {items.length === 0 && <li className="px-4 py-6 text-center text-sm text-[var(--muted)]">{c.none}</li>}
                            {items.map((item) => {
                                const active = item.kind === "d" ? sel === item.i && upz === null : upz === item.i;
                                const di = item.kind === "d" ? item.i : UPAZILAS[item.i][2];
                                return (
                                    <li key={`${item.kind}${item.i}`}>
                                        <button
                                            type="button"
                                            onClick={() => pick(item)}
                                            aria-current={active}
                                            className={`flex w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition ${active ? "bg-[#7D57C1]/10 text-[#7D57C1]" : "hover:bg-[var(--line)]/50"
                                                }`}
                                        >
                                            <span className="min-w-0">
                                                <span className="block truncate text-[15px] font-medium">{item.kind === "d" ? dn(item.i) : un(item.i)}</span>
                                                <span className="block truncate text-xs text-[var(--muted)]">
                                                    {item.kind === "d" ? c.district : `${c.upazila} · ${dn(di)}`}
                                                </span>
                                            </span>
                                            <span className="flex shrink-0 items-center gap-2 text-xs text-[var(--muted)]">
                                                {DISTRICTS[di].remote && <span className="h-2 w-2 rounded-full bg-amber-500" title={c.remote} />}
                                                {item.kind === "d" && `${nf.format(COUNTS[item.i])} ${c.upazilas}`}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>

                        {/* Detail card */}
                        <div className="mt-6 rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-5 shadow-[var(--shadow)] min-[521px]:p-7" aria-live="polite">
                            <div className="flex flex-wrap items-start justify-between gap-3">
                                <div>
                                    <h2 className="text-2xl font-semibold tracking-[-0.02em]">{upz !== null ? un(upz) : dn(sel)}</h2>
                                    <p className="mt-1 text-sm text-[var(--muted)]">
                                        {upz !== null ? `${c.upazila} · ${dn(sel)} · ` : ""}
                                        {bn ? divById[district.division].bn : divById[district.division].name} {c.division}
                                    </p>
                                </div>
                                {district.remote && (
                                    <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs text-amber-700 dark:text-amber-400">{c.remote}</span>
                                )}
                            </div>

                            <dl className="mt-5 grid grid-cols-3 gap-4 border-y border-[var(--line)] py-4 text-sm">
                                <div>
                                    <dt className="text-[var(--muted)]">{c.upazilas}</dt>
                                    <dd className="mt-1 text-lg font-semibold">{nf.format(COUNTS[sel])}</dd>
                                </div>
                                <div>
                                    <dt className="text-[var(--muted)]">{c.servedBy}</dt>
                                    <dd className="mt-1 text-lg font-semibold">{bn ? hub.bn : hub.name}</dd>
                                </div>
                                <div>
                                    <dt className="text-[var(--muted)]">{c.fromDhaka}</dt>
                                    <dd className="mt-1 text-lg font-semibold">{eta}</dd>
                                </div>
                            </dl>

                            <ul className="mt-4 flex flex-wrap gap-2">
                                {services.map((s) => (
                                    <li key={s} className="flex items-center gap-1.5 rounded-full bg-[#7D57C1]/10 px-3 py-1.5 text-xs font-medium text-[#7D57C1]">
                                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                            <path d="M5 12l5 5L20 7" />
                                        </svg>
                                        {s}
                                    </li>
                                ))}
                            </ul>
                            {district.remote && <p className="mt-3 text-xs text-[var(--muted)]">{c.remoteText}</p>}

                            <Link href="/rates" className="mt-6 inline-flex rounded-full bg-[#7D57C1] px-6 py-3 text-[15px] font-semibold text-white transition hover:-translate-y-px hover:bg-[#6c47b0]">
                                {c.price}
                            </Link>
                        </div>
                    </div>

                    {/* ---------- Right: map ---------- */}
                    <div className="min-[961px]:sticky min-[961px]:top-24">
                        <div className="rounded-[28px] border border-white/10 bg-[#161d1a] p-5 text-white min-[521px]:p-6">
                            <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label={c.mapLabel} className="mx-auto block h-auto w-full max-w-[420px]">
                                <path d={MAP_OUTLINE} fill="#1b2420" stroke="#2c3832" strokeWidth="1" strokeLinejoin="round" />

                                {UPAZILAS.map(([name, , d, x, y], i) => {
                                    const isSel = d === sel;
                                    const inDivision = division !== "all" && DISTRICTS[d].division === division;
                                    return (
                                        <circle
                                            key={name + i}
                                            cx={x}
                                            cy={y}
                                            r={isSel ? 2.6 : inDivision ? 1.8 : 1.4}
                                            fill={isSel ? "#d4c4f7" : "#9a7bdc"}
                                            opacity={isSel ? 1 : inDivision ? 0.8 : 0.3}
                                        />
                                    );
                                })}

                                {upz !== null && (
                                    <circle cx={UPAZILAS[upz][3]} cy={UPAZILAS[upz][4]} r="7" fill="none" stroke="#fff" strokeWidth="1.5" />
                                )}

                                {HUBS.map((h) => {
                                    const mine = h.name === hub.name;
                                    return (
                                        <g key={h.name}>
                                            <title>{bn ? h.bn : h.name}</title>
                                            <circle cx={h.x} cy={h.y} r={mine ? 13 : 9} fill="none" stroke={AMBER} strokeWidth="1" opacity={mine ? 0.9 : 0.45} />
                                            <circle cx={h.x} cy={h.y} r="3" fill={AMBER} />
                                        </g>
                                    );
                                })}

                                <text x={labelX} y={Math.max(14, cy - 14)} textAnchor="middle" fontSize="12" fontWeight="600" fill="#fff" stroke="#161d1a" strokeWidth="3.5" paintOrder="stroke">
                                    {dn(sel)}
                                </text>
                            </svg>

                            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/60">
                                <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#9a7bdc]" />{c.upazila}</li>
                                <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-[#d4c4f7]" />{c.selected}</li>
                                <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full" style={{ background: AMBER }} />{c.hub}</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}