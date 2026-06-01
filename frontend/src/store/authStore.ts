import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { TokenResponse } from '@/types'

interface AuthState {
  user: {
    username: string
    email: string
    fullName: string
    roles: string[]
  } | null
  accessToken: string | null
  refreshToken: string | null
  isAuthenticated: boolean
  login: (data: TokenResponse) => void
  logout: () => void
  updateTokens: (access: string, refresh: string) => void
  hasRole: (role: string) => boolean
  isAdmin: () => boolean
  isTeacher: () => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      accessToken: null,
      refreshToken: null,
      isAuthenticated: false,

      login: (data: TokenResponse) => {
        set({
          user: {
            username: data.username,
            email: data.email,
            fullName: data.fullName,
            roles: data.roles,
          },
          accessToken: data.accessToken,
          refreshToken: data.refreshToken,
          isAuthenticated: true,
        })
      },

      logout: () => {
        set({
          user: null,
          accessToken: null,
          refreshToken: null,
          isAuthenticated: false,
        })
      },

      updateTokens: (access: string, refresh: string) => {
        set({ accessToken: access, refreshToken: refresh })
      },

      hasRole: (role: string) => {
        return get().user?.roles?.includes(role) ?? false
      },

      isAdmin: () => get().user?.roles?.includes('ROLE_ADMIN') ?? false,
      isTeacher: () => get().user?.roles?.includes('ROLE_TEACHER') ?? false,
    }),
    {
      name: 'sms-auth',
      partialize: (state) => ({
        user: state.user,
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
