"use client"

import { useMemo, useState } from 'react'
import { useDataStore } from '@/src/store/dataStore'

const ROLE_STYLE: Record<string, { pill: string; dot: string }> = {
  admin: { pill: 'bg-purple-50 text-purple-700 ring-purple-200', dot: 'bg-purple-500' },
  moderator: { pill: 'bg-indigo-50 text-indigo-700 ring-indigo-200', dot: 'bg-indigo-500' },
}
const FALLBACK_STYLE = { pill: 'bg-slate-100 text-slate-600 ring-slate-200', dot: 'bg-slate-400' }

const AVATAR_TONES = [
  'bg-violet-100 text-violet-700',
  'bg-sky-100 text-sky-700',
  'bg-emerald-100 text-emerald-700',
  'bg-amber-100 text-amber-700',
  'bg-rose-100 text-rose-700',
  'bg-indigo-100 text-indigo-700',
]

const initials = (name: string) =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map(w => w[0]?.toUpperCase())
    .join('')

const capitalize = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)

const actionBtn =
  'rounded-lg px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-40'

export default function StaffPage() {
  const { staff } = useDataStore()

  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('all')

  // Build filter tabs from the roles that actually exist
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: staff.length }
    staff.forEach(s => {
      c[s.role] = (c[s.role] ?? 0) + 1
    })
    return c
  }, [staff])

  const filters = ['all', ...Object.keys(counts).filter(k => k !== 'all')]

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return staff.filter(
      s =>
        (filter === 'all' || s.role === filter) &&
        (!q ||
          s.name.toLowerCase().includes(q) ||
          String(s.email).toLowerCase().includes(q) ||
          String(s.assignedHub).toLowerCase().includes(q))
    )
  }, [staff, query, filter])

  return (
    <div className="mx-auto max-w-7xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Staff management</h1>
        <p className="mt-1 text-sm text-slate-500">Manage delivery staff, their roles and hub assignments.</p>
      </div>

      {/* Table card */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        {/* Toolbar */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter by role">
            {filters.map(f => {
              const selected = filter === f
              return (
                <button
                  key={f}
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(f)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-500 ${
                    selected ? 'bg-violet-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {capitalize(f)}
                  <span className={`ml-1.5 tabular-nums ${selected ? 'text-violet-200' : 'text-slate-400'}`}>{counts[f] ?? 0}</span>
                </button>
              )
            })}
          </div>

          <div className="relative sm:w-72">
            <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.3-4.3" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name, email or hub"
              aria-label="Search staff by name, email or hub"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/60 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-violet-200"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-50/70 text-left text-slate-500">
                <th className="px-5 py-3 font-medium">Staff name</th>
                <th className="px-5 py-3 font-medium">Role</th>
                <th className="px-5 py-3 font-medium">Email</th>
                <th className="px-5 py-3 font-medium">Assigned hub</th>
                <th className="px-5 py-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.map((s, i) => {
                const style = ROLE_STYLE[s.role] ?? FALLBACK_STYLE
                return (
                  <tr key={s.id} className="transition-colors hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-semibold ${AVATAR_TONES[i % AVATAR_TONES.length]}`}>
                          {initials(s.name)}
                        </span>
                        <span className="font-medium text-slate-900">{s.name}</span>
                      </div>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${style.pill}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${style.dot}`} />
                        {capitalize(s.role)}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{s.email}</td>
                    <td className="px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700">{s.assignedHub}</span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex gap-2">
                        <button
                          className={`${actionBtn} bg-indigo-50 text-indigo-700 hover:bg-indigo-100 focus-visible:outline-indigo-500`}
                          onClick={() => {}}
                        >
                          Edit
                        </button>
                        <button
                          className={`${actionBtn} bg-rose-50 text-rose-700 hover:bg-rose-100 focus-visible:outline-rose-500`}
                          onClick={() => {}}
                        >
                          Remove
                        </button>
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
                {staff.length === 0 ? 'No staff yet' : 'No staff match your search'}
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {staff.length === 0
                  ? 'Added staff members will show up here.'
                  : 'Try a different name, email or hub, or clear the role filter.'}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-slate-50/50 px-5 py-3 text-xs text-slate-500">
          <span>
            Showing <span className="font-medium text-slate-700">{visible.length}</span> of{' '}
            <span className="font-medium text-slate-700">{staff.length}</span> staff members
          </span>
        </div>
      </section>
    </div>
  )
}