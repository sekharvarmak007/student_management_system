import api from './axios'
import type { AnalyticsDashboard } from '@/types'

export const analyticsApi = {
  getDashboard: () =>
    api.get<AnalyticsDashboard>('/analytics/dashboard').then(r => r.data),
}
