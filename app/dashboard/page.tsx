"use client"

import Link from 'next/link'
import type { ReactNode } from 'react'
import { useDataStore } from '@/src/store/dataStore'

import Restricted from '@/src/components/Restricted'
import type { Parcel } from '@/src/types'

/* ---------- Shared styling ---------- */

const STATUS_STYLE: Record<string, { pill: string; dot: string }> = {
    pending: { pill: 'bg-slate-100 text-slate-600 ring-slate-200', dot: 'bg-slate-400' },
    processing: { pill: 'bg-amber-50 text-amber-700 ring-amber-200', dot: 'bg-amber-500' },
    picked_up: { pill: 'bg-indigo-50 text-indigo-700 ring-indigo-200', dot: 'bg-indigo-500' },
    in_transit: { pill: 'bg-sky-50 text-sky-700 ring-sky-200', dot: 'bg-sky-500' },
    delivered: { pill: 'bg-emerald-50 text-emerald-700 ring-emerald-200', dot: 'bg-emerald-500' },
    returned: { pill: 'bg-purple-50 text-purple-700 ring-purple-200', dot: 'bg-purple-500' },
    cancelled: { pill: 'bg-rose-50 text-rose-700 ring-rose-200', dot: 'bg-rose-500' },
    active: { pill: 'bg-emerald-50 text-emerald-700 ring-emerald-200', dot: 'bg-emerald-500' },
    inactive: { pill: 'bg-rose-50 text-rose-700 ring-rose-200', dot: 'bg-rose-500' },
}

const FALLBACK_STYLE = STATUS_STYLE.pending

const AVATAR_TONES = [
    'bg-violet-100 text-violet-700',
    'bg-sky-100 text-sky-700',
    'bg-emerald-100 text-emerald-700',
    'bg-amber-100 text-amber-700',
    'bg-rose-100 text-rose-700',
    'bg-indigo-100 text-indigo-700',
]

const formatStatus = (s: string) => {
    const text = s.replace(/_/g, ' ')
    return text.charAt(0).toUpperCase() + text.slice(1)
}

const initials = (name: string) =>
    name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0]?.toUpperCase())
        .join('')

/* ---------- Small building blocks ---------- */

function StatusPill({ status }: { status: string }) {
    const style = STATUS_STYLE[status] ?? FALLBACK_STYLE
    return (
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.pill}`}>
            <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
            {formatStatus(status)}
        </span>
    )
}

function Avatar({ name, index = 0 }: { name: string; index?: number }) {
    return (
        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${AVATAR_TONES[index % AVATAR_TONES.length]}`}>
            {initials(name)}
        </span>
    )
}

function Card({ title, href, children, className = '' }: { title: string; href?: string; children: ReactNode; className?: string }) {
    return (
        <section className={`rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] ${className}`}>
            <div className="mb-5 flex items-center justify-between">
                <h2 className="text-base font-semibold text-slate-900">{title}</h2>
                {href && (
                    <Link
                        href={href}
                        className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 transition-colors hover:bg-violet-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500"
                    >
                        View all
                    </Link>
                )}
            </div>
            {children}
        </section>
    )
}

function Empty({ children }: { children: ReactNode }) {
    return (
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-8 text-center text-sm text-slate-500">
            {children}
        </div>
    )
}

function Icon({ path }: { path: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
            <path d={path} />
        </svg>
    )
}

const ICONS = {
    store: 'M3 9l1-5h16l1 5M3 9v11h18V9M3 9c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3c0 1.7 1.3 3 3 3s3-1.3 3-3',
    box: 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8',
    bike: 'M5 18a3 3 0 100-6 3 3 0 000 6zM19 18a3 3 0 100-6 3 3 0 000 6zM5 15l4-8h5l5 8M9 7H7',
    wallet: 'M3 7a2 2 0 012-2h13v4M3 7v10a2 2 0 002 2h14a1 1 0 001-1v-9a1 1 0 00-1-1H5a2 2 0 01-2-2zM16 14h2',
}

const actionBtn =
    'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40'

/* ---------- Page ---------- */

export default function DashboardPage() {
    const { merchants, parcels, riders, hubs, payouts, staff, approveMerchant, denyMerchant, updateParcelStatus } = useDataStore()

    const totalCOD = parcels.reduce((sum, p) => sum + p.cod, 0)
    const activeRiders = riders.filter(r => r.status === 'active').length
    const activeMerchants = merchants.filter(m => m.status === 'active').length
    const deliveredCount = parcels.filter(p => p.status === 'delivered').length
    const deliveryRate = parcels.length ? Math.round((deliveredCount / parcels.length) * 100) : 0
    const totalPayouts = payouts.reduce((sum, p) => sum + p.amount, 0)

    return (
        <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="mb-8 flex flex-col gap-1">
                <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Dashboard</h1>
                <p className="text-sm text-slate-500">A live look at merchants, parcels, riders and cash on delivery.</p>
            </div>

            {/* KPI row */}
            <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Feature card */}
                <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-violet-600 via-violet-700 to-indigo-800 p-6 text-white shadow-lg shadow-violet-900/20">
                    <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-sm font-medium text-violet-100">Total COD</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15">
                            <Icon path={ICONS.wallet} />
                        </span>
                    </div>
                    <div className="text-3xl font-semibold tracking-tight">₹{totalCOD.toLocaleString()}</div>
                    <div className="mt-1 text-sm text-violet-200">Across {parcels.length} parcels</div>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Merchants</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-50 text-sky-600">
                            <Icon path={ICONS.store} />
                        </span>
                    </div>
                    <div className="text-3xl font-semibold tracking-tight text-slate-900">{merchants.length}</div>
                    <div className="mt-1 text-sm text-emerald-600">{activeMerchants} active</div>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Parcels</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
                            <Icon path={ICONS.box} />
                        </span>
                    </div>
                    <div className="text-3xl font-semibold tracking-tight text-slate-900">{parcels.length}</div>
                    <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                        <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${deliveryRate}%` }} />
                    </div>
                    <div className="mt-2 text-sm text-slate-500">{deliveredCount} delivered ({deliveryRate}%)</div>
                </div>

                <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
                    <div className="mb-6 flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-500">Active riders</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                            <Icon path={ICONS.bike} />
                        </span>
                    </div>
                    <div className="text-3xl font-semibold tracking-tight text-slate-900">
                        {activeRiders}
                        <span className="ml-1 text-lg font-medium text-slate-400">/ {riders.length}</span>
                    </div>
                    <div className="mt-1 text-sm text-slate-500">on duty right now</div>
                </div>
            </div>

            {/* Sections */}
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                {/* Merchants */}
                <Card title="Merchant management" href="/merchants" className="lg:col-span-2">
                    <div className="-mx-2 overflow-x-auto px-2">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-100 text-left text-slate-500">
                                    <th className="pb-3 font-medium">Merchant</th>
                                    <th className="pb-3 text-right font-medium">Balance</th>
                                    <th className="pb-3 pl-6 font-medium">Status</th>
                                    <th className="pb-3 pl-6 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {merchants.map((m, i) => (
                                    <tr key={m.id} className="transition-colors hover:bg-slate-50/70">
                                        <td className="py-3">
                                            <div className="flex items-center gap-3">
                                                <Avatar name={m.name} index={i} />
                                                <span className="font-medium text-slate-900">{m.name}</span>
                                            </div>
                                        </td>
                                        <td className="py-3 text-right tabular-nums text-slate-700">{m.balance.toLocaleString()}</td>
                                        <td className="py-3 pl-6">
                                            <StatusPill status={m.status} />
                                        </td>
                                        <td className="py-3 pl-6">
                                            <div className="flex gap-2">
                                                <button
                                                    onClick={() => approveMerchant(m.id)}
                                                    disabled={m.status === 'active'}
                                                    className={`${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100 focus-visible:outline-emerald-500`}
                                                >
                                                    Approve
                                                </button>
                                                <button
                                                    onClick={() => denyMerchant(m.id)}
                                                    disabled={m.status === 'inactive'}
                                                    className={`${actionBtn} bg-rose-50 text-rose-700 hover:bg-rose-100 focus-visible:outline-rose-500`}
                                                >
                                                    Deny
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {merchants.length === 0 && <Empty>No merchants yet. New sign-ups will appear here for approval.</Empty>}
                    </div>
                </Card>

                {/* Riders */}
                <Card title="Riders" href="/riders">
                    <ul className="space-y-1">
                        {riders.map((r, i) => (
                            <li key={r.id} className="flex items-center justify-between gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Avatar name={r.name} index={i + 2} />
                                    <div className="min-w-0">
                                        <div className="truncate text-sm font-medium text-slate-900">{r.name}</div>
                                        <div className="truncate text-xs text-slate-500">{r.assignedHub}</div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end gap-1">
                                    <StatusPill status={r.status} />
                                    <span className="text-xs text-slate-500">{r.deliveriesToday} deliveries today</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                    {riders.length === 0 && <Empty>No riders added yet.</Empty>}
                </Card>

                {/* Parcels */}
                <Card title="Recent parcels" href="/parcels" className="lg:col-span-2">
                    <div className="-mx-2 overflow-x-auto px-2">
                        <table className="w-full text-sm">
                            <thead>
                                <tr className="border-b border-slate-100 text-left text-slate-500">
                                    <th className="pb-3 font-medium">Parcel ID</th>
                                    <th className="pb-3 pl-4 font-medium">Customer</th>
                                    <th className="pb-3 pl-4 font-medium">Status</th>
                                    <th className="pb-3 text-right font-medium">COD</th>
                                    <th className="pb-3 pl-6 font-medium">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50">
                                {parcels.slice(0, 5).map((p: Parcel) => (
                                    <tr key={p.id} className="transition-colors hover:bg-slate-50/70">
                                        <td className="py-3 font-mono text-xs text-slate-700">{p.parcelId}</td>
                                        <td className="py-3 pl-4 font-medium text-slate-900">{p.customer}</td>
                                        <td className="py-3 pl-4">
                                            <StatusPill status={p.status} />
                                        </td>
                                        <td className="py-3 text-right tabular-nums text-slate-700">₹{p.cod.toLocaleString()}</td>
                                        <td className="py-3 pl-6">
                                            <button
                                                onClick={() => updateParcelStatus(p.id, 'delivered')}
                                                disabled={p.status === 'delivered'}
                                                className={`${actionBtn} whitespace-nowrap bg-violet-600 text-white shadow-sm hover:bg-violet-700 focus-visible:outline-violet-500`}
                                            >
                                                Mark delivered
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {parcels.length === 0 && <Empty>No parcels yet. Booked parcels will show up here.</Empty>}
                    </div>
                </Card>

                {/* Hubs */}
                <Card title="Hubs" href="/hubs">
                    <ul className="space-y-4">
                        {hubs.map(h => {
                            const pct = Math.min(100, Math.max(0, h.utilization))
                            const bar = pct >= 90 ? 'bg-rose-500' : pct >= 70 ? 'bg-amber-500' : 'bg-emerald-500'
                            return (
                                <li key={h.id}>
                                    <div className="mb-2 flex items-baseline justify-between gap-3">
                                        <div className="min-w-0">
                                            <div className="truncate text-sm font-medium text-slate-900">{h.name}</div>
                                            <div className="truncate text-xs text-slate-500">{h.location}</div>
                                        </div>
                                        <div className="text-sm font-semibold tabular-nums text-slate-900">{h.utilization}%</div>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                                        <div className={`h-full rounded-full transition-all ${bar}`} style={{ width: `${pct}%` }} />
                                    </div>
                                </li>
                            )
                        })}
                    </ul>
                    {hubs.length === 0 && <Empty>No hubs set up yet.</Empty>}
                </Card>

                {/* Payouts */}
                <Card title="Payouts" href="/payouts">
                    {payouts.length > 0 && (
                        <div className="mb-4 rounded-xl bg-slate-50 px-4 py-3">
                            <div className="text-xs text-slate-500">Total payouts</div>
                            <div className="text-xl font-semibold tabular-nums text-slate-900">₹{totalPayouts.toLocaleString()}</div>
                        </div>
                    )}
                    <ul className="space-y-1">
                        {payouts.map((p, i) => (
                            <li key={p.id} className="flex items-center justify-between gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Avatar name={p.merchantName} index={i + 1} />
                                    <span className="truncate text-sm font-medium text-slate-900">{p.merchantName}</span>
                                </div>
                                <span className="text-sm font-semibold tabular-nums text-slate-900">₹{p.amount.toLocaleString()}</span>
                            </li>
                        ))}
                    </ul>
                    {payouts.length === 0 && <Empty>No payouts yet.</Empty>}
                </Card>

                {/* Staff */}
                <Card title="Staff" href="/staff">
                    <ul className="space-y-1">
                        {staff.map((s, i) => (
                            <li key={s.id} className="flex items-center justify-between gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50">
                                <div className="flex min-w-0 items-center gap-3">
                                    <Avatar name={s.name} index={i + 3} />
                                    <span className="truncate text-sm font-medium text-slate-900">{s.name}</span>
                                </div>
                                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{s.role}</span>
                            </li>
                        ))}
                    </ul>
                    {staff.length === 0 && <Empty>No staff added yet.</Empty>}
                </Card>

                {/* Restricted */}
                <Card title="Restricted section">
                    <Restricted />
                </Card>
            </div>
        </div>
    )
}