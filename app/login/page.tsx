"use client"

import { useState } from 'react'
import { ArrowRight, Lock, Users, ShieldUser } from 'lucide-react'
import { useStore } from '@/src/store/auth'

const creds = {
  admin: { email: 'admin@mycourier.com', password: 'admin123', label: 'Admin', icon: <ShieldUser className="w-5 h-5 text-purple-600" /> },
}

export default function LoginPage() {
  const { login } = useStore()
  const [role, setRoleSel] = useState<'admin' | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const c = creds[role as keyof typeof creds]
    if (!c) return
    if (email === c.email && password === c.password) {
      login({ id: role!, name: c.label, email: c.email, role: role! })
      // Navigate to dashboard - using link since router may not be available
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="min-h-screen bg-[#faf5ff] flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="mb-8 flex items-center gap-2">
          <div className="bg-purple-600 p-2 rounded-lg flex items-center justify-center">
            <Lock className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-purple-700 text-lg tracking-tight">MyCourier</span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-2">Sign in to Admin Panel</h1>
        <p className="text-gray-500 mb-8">Access MyCourier moderation tools</p>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
              key='admin'
              onClick={() => setRoleSel('admin')}
              className={`rounded-lg p-3 flex flex-col items-center gap-2 cursor-pointer transition border ${
                role === 'admin'
                  ? 'bg-purple-50 border-purple-600 ring-2 ring-purple-600 text-purple-700'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-purple-200'
              }`}
            >
              {creds.admin.icon}
              <span className="text-xs font-semibold">{creds.admin.label}</span>
            </button>
        </div>

        {role && (
          <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <label className="text-sm font-medium text-gray-700">Email</label>
            <input
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none transition"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={creds[role as keyof typeof creds].email}
              required
            />
            <label className="text-sm font-medium text-gray-700">Password</label>
            <input
              className="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-purple-500 outline-none transition"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {error && (
              <p className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-lg">{error}</p>
            )}
            <button
              type="submit"
              className="w-full py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition flex items-center justify-center gap-2"
            >
              <ArrowRight className="w-4 h-4" /> Sign in
            </button>
          </form>
        )}

        <p className="mt-6 text-center text-sm text-gray-500">
          Back to{' '}
          <a href="/" className="text-purple-600 hover:underline font-medium">
            Merchant Panel
          </a>
        </p>
      </div>
    </div>
  )
}