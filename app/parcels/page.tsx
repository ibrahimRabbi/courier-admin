"use client"

import { useMemo, useState } from 'react'
import { useDataStore } from '@/src/store/dataStore'
import { useStore } from '@/src/store/auth'
import type { Parcel } from '@/src/types'

const STATUS_STYLE: Record<string, { pill: string; dot: string }> = {
  pending: { pill: 'bg-slate-100 text-slate-600 ring-slate-200', dot: 'bg-slate-400' },
  processing: { pill: 'bg-amber-50 text-amber-700 ring-amber-200', dot: 'bg-amber-500' },
  picked_up: { pill: 'bg-indigo-50 text-indigo-700 ring-indigo-200', dot: 'bg-indigo-500' },
  in_transit: { pill: 'bg-sky-50 text-sky-700 ring-sky-200', dot: 'bg-sky-500' },
  delivered: { pill: 'bg-emerald-50 text-emerald-700 ring-emerald-200', dot: 'bg-emerald-500' },
  returned: { pill: 'bg-purple-50 text-purple-700 ring-purple-200', dot: 'bg-purple-500' },
  cancelled: { pill: 'bg-rose-50 text-rose-700 ring-rose-200', dot: 'bg-rose-500' },
}
const FALLBACK_STYLE = STATUS_STYLE.pending

const FILTERS = ['all', 'pending', 'processing', 'picked_up', 'in_transit', 'delivered', 'returned', 'cancelled'] as const
type Filter = (typeof FILTERS)[number]

const formatStatus = (s: string) => {
  const text = s.replace(/_/g, ' ')
  return text.charAt(0).toUpperCase() + text.slice(1)
}

const actionBtn =
  'whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40'

export default function ParcelsPage() {
  const { parcels, updateParcelStatus } = useDataStore()
  const { user } = useStore()

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('all')

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: parcels.length }
    parcels.forEach((p: Parcel) => {
      c[p.status] = (c[p.status] ?? 0) + 1
    })
    return c
  }, [parcels])

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return parcels.filter(
      (p: Parcel) =>
        (filter === 'all' || p.status === filter) &&
        (!q || p.parcelId.toLowerCase().includes(q) || p.customer.toLowerCase().includes(q))
    )
  }, [parcels, query, filter])

  const visibleCOD = visible.reduce((sum: number, p: Parcel) => sum + p.cod, 0)

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Parcel management</h1>
        <p className="mt-1 text-sm text-slate-500">Track parcels and update their delivery status.</p>
      </div>

      {/* Table card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex gap-1.5 overflow-x-auto pb-1 lg:pb-0" role="tablist" aria-label="Filter by status">
            {FILTERS.filter(f => f === 'all' || counts[f]).map(f => {
              const selected = filter === f
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(f)}
                  className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 ${
                    selected ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {f === 'all' ? 'All' : formatStatus(f)}
                  <span className={`ml-1.5 tabular-nums ${selected ? 'text-violet-200' : 'text-slate-400'}`}>{counts[f] ?? 0}</span>
                </button>
              )
            })}
          </div>

          <div className="relative lg:w-64">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by ID or customer"
              aria-label="Search parcels by ID or customer"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50/70 text-left text-slate-500">
                <th className="px-5 py-3 font-medium">Parcel ID</th>
                <th className="px-5 py-3 font-medium">Customer</th>
                <th className="px-5 py-3 font-medium">Origin</th>
                <th className="px-5 py-3 font-medium">Destination</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">COD</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((p: Parcel) => {
                const style = STATUS_STYLE[p.status] ?? FALLBACK_STYLE
                return (
                  <tr key={p.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2 py-1 font-mono text-xs text-slate-700">{p.parcelId}</span>
                    </td>
                    <td className="px-5 py-4 font-medium text-slate-900">{p.customer}</td>
                    <td className="px-5 py-4 text-slate-600">{p.origin}</td>
                    <td className="px-5 py-4 text-slate-600">{p.destination}</td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.pill}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {formatStatus(p.status)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right tabular-nums text-slate-700">₹{p.cod.toLocaleString()}</td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        {user?.role === 'admin' && (
                          <>
                            <button
                              onClick={() => updateParcelStatus(p.id, 'delivered')}
                              disabled={p.status === 'delivered'}
                              className={`${actionBtn} bg-emerald-50 text-emerald-700 hover:bg-emerald-100 focus-visible:outline-emerald-500`}
                            >
                              Mark delivered
                            </button>
                            <button
                              onClick={() => updateParcelStatus(p.id, 'in_transit')}
                              disabled={p.status === 'in_transit'}
                              className={`${actionBtn} bg-sky-50 text-sky-700 hover:bg-sky-100 focus-visible:outline-sky-500`}
                            >
                              In transit
                            </button>
                            <button
                              onClick={() => updateParcelStatus(p.id, 'processing')}
                              disabled={p.status === 'processing'}
                              className={`${actionBtn} bg-amber-50 text-amber-700 hover:bg-amber-100 focus-visible:outline-amber-500`}
                            >
                              Processing
                            </button>
                          </>
                        )}
                        {!user?.role && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
                            <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="5" y="11" width="14" height="9" rx="2" />
                              <path d="M8 11V8a4 4 0 018 0v3" />
                            </svg>
                            Restricted
                          </span>
                        )}
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>

          {visible.length === 0 && (
            <div className="px-5 py-14 text-center">
              <p className="text-sm font-medium text-slate-900">
                {parcels.length === 0 ? 'No parcels yet' : 'No parcels match your search'}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {parcels.length === 0
                  ? 'Booked parcels will show up here.'
                  : 'Try a different ID or customer name, or clear the status filter.'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3 text-xs text-slate-500">
          <span>
            Showing <span className="font-medium text-slate-700">{visible.length}</span> of{' '}
            <span className="font-medium text-slate-700">{parcels.length}</span> parcels
          </span>
          <span>
            COD in view: <span className="font-medium tabular-nums text-slate-700">₹{visibleCOD.toLocaleString()}</span>
          </span>
        </div>
      </section>
    </div>
  )
}