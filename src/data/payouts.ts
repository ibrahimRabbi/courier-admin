import { Payout } from '../types'

export const dummyPayouts: Payout[] = [
  { id: 'po1', merchantId: 'm1', merchantName: 'Aura Fashion & Lifestyle', amount: 10720, status: 'completed', date: '2024-11-30' },
  { id: 'po2', merchantId: 'm2', merchantName: 'TechGear India', amount: 8450, status: 'completed', date: '2024-10-10' },
  { id: 'po3', merchantId: 'm1', merchantName: 'Aura Fashion & Lifestyle', amount: 4500, status: 'pending', date: '2024-12-08' },
  { id: 'po4', merchantId: 'm3', merchantName: 'BeautyZone', amount: 0, status: 'failed', date: '2024-09-25' },
]