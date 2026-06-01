import { useAnalytics } from '@/hooks/useAnalytics'
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import StatCard from '@/components/StatCard'
import { Users, BookOpen, UserCheck, TrendingUp } from 'lucide-react'

const COLORS = ['#7c3aed', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function AnalyticsPage() {
  const { data, isLoading } = useAnalytics()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Institutional performance at a glance</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total Students" value={data?.totalStudents ?? 0} icon={Users} color="primary" loading={isLoading} />
        <StatCard title="Active Students" value={data?.activeStudents ?? 0} icon={Users} color="emerald" loading={isLoading} />
        <StatCard title="Total Courses" value={data?.totalCourses ?? 0} icon={BookOpen} color="blue" loading={isLoading} />
        <StatCard title="Avg GPA" value={data?.averageGpa?.toFixed(2) ?? '0.00'} icon={TrendingUp} color="purple" loading={isLoading} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrollment trend */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Enrollment Trend</h3>
          <p className="text-xs text-muted-foreground mb-4">Monthly enrollments this year</p>
          {isLoading ? <div className="skeleton h-56 rounded-xl" /> : (
            <ResponsiveContainer width="100%" height={230}>
              <AreaChart data={data?.enrollmentTrend ?? []}>
                <defs>
                  <linearGradient id="grad1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="count" stroke="#7c3aed" fill="url(#grad1)" strokeWidth={2.5} dot={{ r: 4, fill: '#7c3aed' }} />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Students by Department */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Students by Department</h3>
          <p className="text-xs text-muted-foreground mb-4">Distribution across departments</p>
          {isLoading ? <div className="skeleton h-56 rounded-xl" /> : (
            <ResponsiveContainer width="100%" height={230}>
              <PieChart>
                <Pie data={data?.studentsByDepartment ?? []} dataKey="count" nameKey="department"
                  cx="50%" cy="50%" outerRadius={90} innerRadius={45} paddingAngle={3}>
                  {(data?.studentsByDepartment ?? []).map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '12px' }} />
                <Legend iconType="circle" iconSize={8} />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Attendance per course */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Attendance Rate by Course</h3>
          <p className="text-xs text-muted-foreground mb-4">Average attendance percentage</p>
          {isLoading ? <div className="skeleton h-56 rounded-xl" /> : (
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={data?.attendancePerCourse ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="course" tick={{ fontSize: 10, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis domain={[0, 100]} unit="%" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '12px' }}
                  formatter={(v: number) => [`${v}%`, 'Attendance']} />
                <Bar dataKey="percentage" fill="#10b981" radius={[6, 6, 0, 0]} maxBarSize={60} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Grade distribution */}
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="font-semibold text-foreground mb-1">Grade Distribution</h3>
          <p className="text-xs text-muted-foreground mb-4">Overall grade spread across all courses</p>
          {isLoading ? <div className="skeleton h-56 rounded-xl" /> : (
            <ResponsiveContainer width="100%" height={230}>
              <BarChart data={data?.gradeDistribution ?? []}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="grade" tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <YAxis tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="count" fill="#7c3aed" radius={[6, 6, 0, 0]} maxBarSize={60} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  )
}
