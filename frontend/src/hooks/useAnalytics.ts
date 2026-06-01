import { useQuery } from '@tanstack/react-query'
import { analyticsApi } from '@/api/analytics'

export function useAnalytics() {
  return useQuery({
    queryKey: ['analytics', 'dashboard'],
    queryFn: analyticsApi.getDashboard,
    staleTime: 5 * 60 * 1000,
    refetchInterval: 5 * 60 * 1000,
  })
}
