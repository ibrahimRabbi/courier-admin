"use client";

import { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { BRANCHES, HUB_DETAILS, Place } from "./LocationData";
import { DIVISIONS } from "@/app/rates/_compo/rateData";

export default function Locations() {
    const { t, lang } = useLanguage();
    const c = t.coveragePage;
    const bn = lang === "bn";
    const [tab, setTab] = useState<"hubs" | "branches">("hubs");
    const [division, setDivision] = useState("all");

    const list: ReadonlyArray<Place> = (tab === "hubs" ? HUB_DETAILS : BRANCHES).filter(
        (p) => division === "all" || p.division === division
    );

    const chipBase = "shrink-0 rounded-full border px-4 py-2 text-sm transition";
    const on = "border-[#7D57C1] bg-[#7D57C1] text-white";
    const off = "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[#7D57C1]";

    return (
        <section id="locations" className="pb-16 min-[961px]:pb-24">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                <div className="flex flex-col gap-6 min-[961px]:flex-row min-[961px]:items-end min-[961px]:justify-between">
                    <div className="max-w-[620px]">
                        <h2 className="text-[clamp(1.8rem,3.6vw,2.8rem)] font-semibold leading-[1.1] tracking-[-0.03em]">{c.locTitle}</h2>
                        <p className="mt-3 text-[var(--muted)]">{c.locLead}</p>
                    </div>

                    {/* Tabs */}
                    <div role="tablist" className="flex w-fit rounded-full border border-[var(--line)] bg-[var(--surface)] p-1">
                        {(["hubs", "branches"] as const).map((k) => (
                            <button
                                key={k}
                                role="tab"
                                aria-selected={tab === k}
                                type="button"
                                onClick={() => setTab(k)}
                                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${tab === k ? "bg-[#7D57C1] text-white" : "text-[var(--muted)]"}`}
                            >
                                {k === "hubs" ? c.tabHubs : c.tabBranches}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="mt-6 flex gap-2 overflow-x-auto pb-1">
                    <button type="button" onClick={() => setDivision("all")} className={`${chipBase} ${division === "all" ? on : off}`}>
                        {c.all}
                    </button>
                    {DIVISIONS.map((dv) => (
                        <button key={dv.id} type="button" onClick={() => setDivision(dv.name)} className={`${chipBase} ${division === dv.name ? on : off}`}>
                            {bn ? dv.bn : dv.name}
                        </button>
                    ))}
                </div>

                <ul className="mt-6 grid gap-4 min-[641px]:grid-cols-2 min-[961px]:grid-cols-3">
                    {list.map((p) => {
                        const isHub = tab === "hubs";
                        const label = `${bn ? p.bn : p.name} ${isHub ? c.hubSuffix : c.branchSuffix}`;
                        return (
                            <li key={p.name} className="flex flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <h3 className="text-lg font-semibold tracking-[-0.01em]">{label}</h3>
                                    {isHub && <span className="shrink-0 rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-medium text-amber-700 dark:text-amber-400">{c.hubBadge}</span>}
                                </div>
                                <p className="mt-2 text-[15px] text-[var(--muted)]">{p.address}</p>
                                <p className="mt-1 text-sm text-[var(--muted)]">{isHub ? c.hoursHub : c.hoursBranch}</p>

                                <div className="mt-5 flex flex-wrap gap-2 pt-1">
                                    <a href={`tel:${p.phone.replace(/-/g, "")}`} className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium transition hover:border-[#7D57C1] hover:text-[#7D57C1]">
                                        {c.call} {p.phone}
                                    </a>
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${p.name} ${p.address}`)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="rounded-full border border-[var(--line)] px-4 py-2 text-sm font-medium transition hover:border-[#7D57C1] hover:text-[#7D57C1]"
                                    >
                                        {c.directions}
                                    </a>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
}