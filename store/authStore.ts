'use client'

import { create } from 'zustand'
import { User } from '@/lib/types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => void
  logout: () => void
  setUser: (user: User) => void
}

const defaultUser: User = {
  id: '1',
  name: 'Ahmed Manager',
  email: 'manager@textile.com',
  role: 'manager',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
  joinDate: '2024-01-15',
}

export const useAuth = create<AuthState>((set) => ({
  user: defaultUser,
  isAuthenticated: true,

  login: (email, password) => {
    // Mock login
    const user: User = {
      id: '1',
      name: 'Ahmed Manager',
      email,
      role: 'manager',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed',
      joinDate: new Date().toISOString().split('T')[0],
    }
    set({ user, isAuthenticated: true })
  },

  logout: () => {
    set({ user: null, isAuthenticated: false })
  },

  setUser: (user) => set({ user, isAuthenticated: true }),
}))
