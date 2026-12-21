export type UserRole = 'admin' | 'moderator'

export type User = {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

export type Merchant = {
  id: string
  name: string
  email: string
  phone: string
  address: string
  status: 'active' | 'inactive' | 'pending' | 'rejected'
  createdAt: string
  updatedAt: string
  type: string
  logo?: string
  contactPerson: string
  balance: number
  shippingRate: number
  payoutThreshold: number
  taxRate: number
  primaryColor: string
  timezone: string
  commission: number
}

export type ParcelStatus =
  | 'pending'
  | 'picked_up'
  | 'in_transit'
  | 'delivered'
  | 'returned'
  | 'cancelled'
  | 'processing'

export type Parcel = {
  id: string
  parcelId: string
  merchantId: string
  merchantName: string
  customer: string
  phone: string
  origin: string
  destination: string
  cod: number
  charge: number
  status: ParcelStatus
  updatedAt: string
  notes?: string
  weight?: string
  items?: string
}

export type Rider = {
  id: string
  name: string
  phone: string
  vehicle: string
  license: string
  status: 'active' | 'offline'
  assignedHub: string
  deliveriesToday: number
}

export type Hub = {
  id: string
  name: string
  location: string
  capacity: number
  utilization: number
  status: 'operational' | 'maintenance'
}

export type Payout = {
  id: string
  merchantId: string
  merchantName: string
  amount: number
  status: 'pending' | 'completed' | 'failed'
  date: string
}

export type Staff = {
  id: string
  name: string
  email: string
  role: UserRole
  status: 'active' | 'inactive'
  joined: string
  assignedHub: string
}

export type DashboardStat = {
  title: string
  value: number | string
  change?: string
  changePercent?: number
  icon?: React.ReactNode
  badge?: string
}