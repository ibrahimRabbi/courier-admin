"use client";

import { useLanguage } from "@/context/LanguageContext";
import { quote } from "./rate";

const WEIGHTS = [1, 2, 5, 10];

export default function RateChart() {
    const { t, lang } = useLanguage();
    const nf = new Intl.NumberFormat(lang === "bn" ? "bn-BD" : "en-US");
    const price = (zone: "inside" | "outside", weight: number) =>
        `৳${nf.format(quote({ zone, weight, size: "small", remoteEnds: 0, service: "standard" }).total)}`;

    return (
        <section className="pb-16 min-[961px]:pb-24">
            <div className="mx-auto w-full max-w-[1240px] px-[18px] min-[521px]:px-6">
                <h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-semibold tracking-[-0.03em]">{t.rates.chart.title}</h2>
                <p className="mt-2 text-[var(--muted)]">{t.rates.chart.note}</p>

                <div className="mt-6 max-w-[720px] overflow-x-auto rounded-2xl border border-[var(--line)] bg-[var(--surface)]">
                    <table className="w-full min-w-[420px] text-left text-[15px]">
                        <thead>
                            <tr className="border-b border-[var(--line)] text-sm text-[var(--muted)]">
                                <th className="px-5 py-3.5 font-medium">{t.rates.weight}</th>
                                <th className="px-5 py-3.5 font-medium">{t.rates.inside}</th>
                                <th className="px-5 py-3.5 font-medium">{t.rates.outside}</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--line)]">
                            {WEIGHTS.map((w) => (
                                <tr key={w}>
                                    <td className="px-5 py-3.5 font-medium">{nf.format(w)} {t.rates.kg}</td>
                                    <td className="px-5 py-3.5">{price("inside", w)}</td>
                                    <td className="px-5 py-3.5">{price("outside", w)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    );
}