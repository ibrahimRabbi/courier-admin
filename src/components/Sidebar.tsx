"use client"

import Link from 'next/link'
import React from 'react'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Package,
  Truck,
  Building2,
  CreditCard,
  UserCog,
  Settings,
  ShieldAlert,
  LogOut,
  Menu,
  ChevronRight,
} from 'lucide-react'
import useStore from '@/src/store/auth'

type LinkItem = {
  key: string
  label: string
  href: string
  icon: React.ReactNode
}

const navLinks: LinkItem[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    href: '/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    key: 'merchants',
    label: 'Merchants',
    href: '/merchants',
    icon: <Users className="w-5 h-5" />,
  },
  {
    key: 'parcels',
    label: 'Parcels',
    href: '/parcels',
    icon: <Package className="w-5 h-5" />,
  },
  {
    key: 'riders',
    label: 'Riders',
    href: '/riders',
    icon: <Truck className="w-5 h-5" />,
  },
  {
    key: 'hubs',
    label: 'Hubs',
    href: '/hubs',
    icon: <Building2 className="w-5 h-5" />,
  },
  {
    key: 'payouts',
    label: 'Payouts',
    href: '/payouts',
    icon: <CreditCard className="w-5 h-5" />,
  },
  {
    key: 'staff',
    label: 'Staff',
    href: '/staff',
    icon: <UserCog className="w-5 h-5" />,
  },
  {
    key: 'settings',
    label: 'Settings',
    href: '/settings',
    icon: <Settings className="w-5 h-5" />,
  },
]

export default function Sidebar() {
  const pathname = usePathname()
 

  const links = navLinks

  return (
    <aside className="border-r border-purple-100 bg-white h-screen flex flex-col overflow-y-auto">
      <div className="flex items-center justify-between h-14 px-4 shrink-0 border-b border-gray-100">
        <Link href={'/dashboard'} className="flex items-center gap-2">
          <div className="bg-purple-600 p-2 rounded-lg flex items-center justify-center shrink-0">
            <Package className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-purple-700 text-lg tracking-tight">MyCourier</span>
        </Link>
        
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
        {links.map((item) => {
          const active = pathname === item.href
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${active ? 'bg-purple-600 text-white shadow-sm' : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'}`}>
              {item.icon}
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-gray-100">
        <button
          
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 transition"
        >
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </div>
    </aside>
  )
}