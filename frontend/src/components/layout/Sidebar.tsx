import { NavLink } from 'react-router-dom'
import { useAuthStore } from '@/store/authStore'
import { cn } from '@/lib/utils'
import {
  LayoutDashboard, Users, BookOpen, UserCheck, ClipboardList,
  Award, BarChart3, FileText, ChevronLeft, GraduationCap
} from 'lucide-react'

interface SidebarProps {
  open: boolean
  onToggle: () => void
}

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: [] },
  { to: '/students', icon: Users, label: 'Students', roles: ['ROLE_ADMIN', 'ROLE_TEACHER'] },
  { to: '/courses', icon: BookOpen, label: 'Courses', roles: [] },
  { to: '/enrollment', icon: UserCheck, label: 'Enrollment', roles: ['ROLE_ADMIN', 'ROLE_TEACHER'] },
  { to: '/attendance', icon: ClipboardList, label: 'Attendance', roles: ['ROLE_ADMIN', 'ROLE_TEACHER'] },
  { to: '/grades', icon: Award, label: 'Grades', roles: ['ROLE_ADMIN', 'ROLE_TEACHER'] },
  { to: '/analytics', icon: BarChart3, label: 'Analytics', roles: ['ROLE_ADMIN', 'ROLE_TEACHER'] },
  { to: '/reports', icon: FileText, label: 'Reports', roles: ['ROLE_ADMIN'] },
]

export default function Sidebar({ open, onToggle }: SidebarProps) {
  const user = useAuthStore(s => s.user)

  const filteredItems = navItems.filter(item =>
    item.roles.length === 0 || user?.roles?.some(r => item.roles.includes(r))
  )

  return (
    <aside
      className={cn(
        'flex flex-col bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 ease-in-out relative',
        open ? 'w-64' : 'w-16'
      )}
    >
      {/* Logo */}
      <div className={cn(
        'flex items-center gap-3 px-4 py-5 border-b border-sidebar-border',
        !open && 'justify-center px-0'
      )}>
        <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
          <GraduationCap className="w-5 h-5 text-white" />
        </div>
        {open && (
          <div className="overflow-hidden">
            <p className="font-bold text-sm text-sidebar-foreground leading-tight">SMS</p>
            <p className="text-xs text-sidebar-foreground/60 leading-tight">Student Portal</p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-2 space-y-1 overflow-y-auto scrollbar-thin">
        {filteredItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150',
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground shadow-sm'
                  : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                !open && 'justify-center px-0'
              )
            }
            title={!open ? label : undefined}
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            {open && <span className="truncate">{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* User info */}
      {open && user && (
        <div className="px-3 py-4 border-t border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              {user.fullName?.charAt(0).toUpperCase()}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-medium text-sidebar-foreground truncate">{user.fullName}</p>
              <p className="text-xs text-sidebar-foreground/50 truncate">
                {user.roles?.[0]?.replace('ROLE_', '')}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Toggle button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-8 w-6 h-6 rounded-full bg-sidebar border border-sidebar-border flex items-center justify-center shadow-md hover:bg-sidebar-accent transition-colors"
      >
        <ChevronLeft className={cn('w-3 h-3 text-sidebar-foreground/60 transition-transform', !open && 'rotate-180')} />
      </button>
    </aside>
  )
}
