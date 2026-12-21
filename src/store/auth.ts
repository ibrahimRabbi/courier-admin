import { create } from 'zustand'
import type { UserRole } from '../types'

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

export interface AuthStore {
  isAdmin: boolean
  isModerator: boolean
  user: User | null
  login: (user: User) => void
  logout: () => void
  setRole: (role: UserRole) => void
}

export const useStore = create<AuthStore>()((set) => ({
  isAdmin: false,
  isModerator: false,
  user: null,
  login: (user) =>
    set({ user, isAdmin: user.role === 'admin', isModerator: user.role === 'moderator' }),
  logout: () => set({ user: null, isAdmin: false, isModerator: false }),
  setRole: (role) => set({ isAdmin: role === 'admin', isModerator: role === 'moderator' }),
}))

export default useStore
