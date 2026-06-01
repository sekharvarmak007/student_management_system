import api from './axios'
import type { TokenResponse, User } from '@/types'

export const authApi = {
  login: (username: string, password: string) =>
    api.post<TokenResponse>('/auth/login', { username, password }).then(r => r.data),

  refresh: (refreshToken: string) =>
    api.post<TokenResponse>('/auth/refresh', { refreshToken }).then(r => r.data),

  logout: () => api.post('/auth/logout'),

  forgotPassword: (email: string) =>
    api.post('/auth/forgot-password', { email }).then(r => r.data),

  resetPassword: (token: string, newPassword: string) =>
    api.post('/auth/reset-password', { token, newPassword }).then(r => r.data),

  getProfile: () => api.get<User>('/auth/profile').then(r => r.data),

  updateProfile: (data: Partial<User>) =>
    api.put<User>('/auth/profile', data).then(r => r.data),

  register: (data: any) =>
    api.post('/auth/register', data).then(r => r.data),
}
