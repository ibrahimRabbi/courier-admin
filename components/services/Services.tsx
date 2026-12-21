"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

const ITEMS = [
    {
        href: "/quote",
        icon: (
            <>
                <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
                <path d="M3 8l9 5 9-5M12 13v8" />
            </>
        ),
    },
    {
        href: "/#track",
        icon: (
            <>
                <path d="M12 21s-7-6.2-7-11a7 7 0 0114 0c0 4.8-7 11-7 11z" />
                <circle cx="12" cy="10" r="2.5" />
            </>
        ),
    },
    {
        href: "/business",
        icon: (
            <>
                <path d="M12 3l9 5-9 5-9-5 9-5z" />
                <path d="M3 13l9 5 9-5M3 17.5l9 5 9-5" />
            </>
        ),
    },
];

export default function Services() {
    const { t } = useLanguage();

    return (
        <section id="services" className="py-16 min-[961px]:py-24">
            <div className="mx-auto grid w-full max-w-[1240px] items-center gap-12 px-[18px] min-[521px]:px-6 min-[961px]:grid-cols-2 min-[961px]:gap-16">
                {/* Left: image */}
                <div className="mx-auto w-full max-w-[560px] min-[961px]:max-w-none">
                    <Image
                        src="https://res.cloudinary.com/dymnrefpr/image/upload/v1796541991/nfopkvbb5fykyps80neh.png"
                        alt="Courier service"
                        width={800}
                        height={800}
                        sizes="(max-width: 960px) 100vw, 560px"
                        className="h-auto w-full"
                    />
                </div>

                {/* Right: heading + vertical steps */}
                <div>
                    <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.03em]">
                        {t.services.title}
                    </h2>
                    <p className="mt-4 max-w-[34em] text-[clamp(1rem,1.4vw,1.1rem)] text-[var(--muted)]">
                        {t.services.lead}
                    </p>

                    <ul className="mt-10">
                        {t.services.items.map((item, i) => {
                            const isLast = i === t.services.items.length - 1;
                            return (
                                <li key={item.title} className="relative pb-8 last:pb-0">
                                    {/* Vertical connector */}
                                    {!isLast && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute top-14 bottom-2 left-6 w-px -translate-x-1/2 bg-[var(--line)]"
                                        />
                                    )}

                                    <Link href='https://marchent-panal.vercel.app/add-parcel' className="group flex items-center gap-5">
                                        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#7D57C1]/10 text-[#7D57C1] transition group-hover:bg-[#7D57C1] group-hover:text-white">
                                            <svg
                                                width="22"
                                                height="22"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.8"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                aria-hidden="true"
                                            >
                                                {ITEMS[i].icon}
                                            </svg>
                                        </span>

                                        <span className="flex-1">
                                            <span className="block text-xl font-semibold tracking-[-0.01em]">
                                                {item.title}
                                            </span>
                                            <span className="mt-0.5 block text-[15px] text-[var(--muted)]">
                                                {item.text}
                                            </span>
                                        </span>

                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                            className="shrink-0 text-[var(--muted)] transition group-hover:translate-x-1 group-hover:text-[#7D57C1]"
                                        >
                                            <path d="M5 12h14M13 6l6 6-6 6" />
                                        </svg>
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </div>
            </div>
        </section>
    );
}