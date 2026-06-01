import { TrendingUp, TrendingDown, Minus } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { LucideIcon } from 'lucide-react'

interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  icon: LucideIcon
  trend?: 'up' | 'down' | 'neutral'
  trendValue?: string
  color?: 'primary' | 'emerald' | 'blue' | 'purple' | 'orange'
  loading?: boolean
}

const colorMap = {
  primary: 'from-violet-500 to-purple-600',
  emerald: 'from-emerald-500 to-teal-600',
  blue: 'from-blue-500 to-cyan-600',
  purple: 'from-purple-500 to-pink-600',
  orange: 'from-orange-500 to-amber-600',
}

export default function StatCard({
  title, value, subtitle, icon: Icon, trend, trendValue, color = 'primary', loading
}: StatCardProps) {
  if (loading) {
    return (
      <div className="bg-card border border-border rounded-2xl p-6">
        <div className="skeleton h-4 w-24 rounded mb-4" />
        <div className="skeleton h-8 w-20 rounded mb-2" />
        <div className="skeleton h-3 w-32 rounded" />
      </div>
    )
  }

  return (
    <div className="bg-card border border-border rounded-2xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
        </div>
        <div className={cn(
          'w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center flex-shrink-0',
          colorMap[color]
        )}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>

      <div className="space-y-1">
        <p className="text-3xl font-bold text-foreground tracking-tight">{value}</p>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>

      {trend && trendValue && (
        <div className={cn(
          'flex items-center gap-1 mt-3 text-xs font-medium',
          trend === 'up' ? 'text-emerald-500' : trend === 'down' ? 'text-red-500' : 'text-muted-foreground'
        )}>
          {trend === 'up' && <TrendingUp className="w-3.5 h-3.5" />}
          {trend === 'down' && <TrendingDown className="w-3.5 h-3.5" />}
          {trend === 'neutral' && <Minus className="w-3.5 h-3.5" />}
          <span>{trendValue}</span>
        </div>
      )}
    </div>
  )
}
