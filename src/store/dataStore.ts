import { create } from 'zustand'
import { dummyMerchants } from '../data/merchants'
import { dummyParcels } from '../data/parcels'
import { dummyRiders } from '../data/riders'
import { dummyHubs } from '../data/hubs'
import { dummyPayouts } from '../data/payouts'
import { dummyStaff } from '../data/staff'
import type { Merchant, Parcel, Rider, Hub, Payout, Staff } from '../types'

type State = {
  merchants: Merchant[]
  parcels: Parcel[]
  riders: Rider[]
  hubs: Hub[]
  payouts: Payout[]
  staff: Staff[]
  approveMerchant: (id: string) => void
  denyMerchant: (id: string) => void
  updateParcelStatus: (id: string, status: Parcel['status']) => void
}

const useDataStore = create<State>((set) => ({
  merchants: dummyMerchants,
  parcels: dummyParcels,
  riders: dummyRiders,
  hubs: dummyHubs,
  payouts: dummyPayouts,
  staff: dummyStaff,

  approveMerchant: (id) => set((s) => ({
    merchants: s.merchants.map((m) => m.id === id ? { ...m, status: 'active' as const, updatedAt: new Date().toISOString() } : m),
  })),
  denyMerchant: (id) => set((s) => ({
    merchants: s.merchants.map((m) => m.id === id ? { ...m, status: 'rejected' as const, updatedAt: new Date().toISOString() } : m),
  })),
  updateParcelStatus: (id, status) => set((s) => ({
    parcels: s.parcels.map((p) => p.id === id ? { ...p, status, updatedAt: new Date().toISOString().slice(0, 16).replace('T', ' ') } : p),
  })),
}))

export { useDataStore }
export default useDataStore