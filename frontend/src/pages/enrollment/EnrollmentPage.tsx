import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { enrollmentsApi } from '@/api/enrollments'
import { studentsApi } from '@/api/students'
import { coursesApi } from '@/api/courses'
import DataTable from '@/components/DataTable'
import ConfirmDialog from '@/components/ConfirmDialog'
import { toast } from '@/components/ui/use-toast'
import { getStatusColor, formatDateTime } from '@/lib/utils'
import type { Enrollment } from '@/types'
import { UserPlus, UserMinus } from 'lucide-react'

export default function EnrollmentPage() {
  const qc = useQueryClient()
  const [page, setPage] = useState(0)
  const [studentId, setStudentId] = useState<number | ''>('')
  const [courseId, setCourseId] = useState<number | ''>('')
  const [dropId, setDropId] = useState<number | null>(null)

  const { data: students } = useQuery({ queryKey: ['students-all'], queryFn: () => studentsApi.getAll({ size: 200 }) })
  const { data: courses } = useQuery({ queryKey: ['courses-all'], queryFn: () => coursesApi.getAll({ size: 200 }) })
  const { data: enrollments, isLoading } = useQuery({
    queryKey: ['enrollments', studentId, page],
    queryFn: () => studentId ? enrollmentsApi.getByStudent(Number(studentId), { page, size: 20 }) : null,
    enabled: !!studentId,
  })

  const enroll = useMutation({
    mutationFn: () => enrollmentsApi.enroll(Number(studentId), Number(courseId)),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['enrollments'] })
      setCourseId('')
      toast({ title: 'Student enrolled successfully' })
    },
    onError: (err: any) => {
      toast({ title: err.response?.data?.message || 'Enrollment failed', variant: 'destructive' })
    },
  })

  const drop = useMutation({
    mutationFn: (id: number) => enrollmentsApi.drop(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['enrollments'] })
      setDropId(null)
      toast({ title: 'Student dropped from course' })
    },
    onError: () => {
      toast({ title: 'Failed to drop enrollment', variant: 'destructive' })
    },
  })

  const columns = [
    { key: 'courseCode', header: 'Code', render: (v: string) => <span className="font-mono text-xs font-semibold text-primary">{v}</span> },
    { key: 'courseName', header: 'Course' },
    {
      key: 'status',
      header: 'Status',
      render: (v: string) => (
        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(v)}`}>
          {v}
        </span>
      ),
    },
    { key: 'enrolledAt', header: 'Enrolled At', render: (v: string) => formatDateTime(v) },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Enrollment</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Enroll and manage student course registrations</p>
      </div>

      {/* Enroll form */}
      <div className="bg-card border border-border rounded-2xl p-6">
        <h3 className="text-sm font-semibold text-foreground mb-4">Enroll Student</h3>
        <div className="flex flex-wrap gap-3 items-end">
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Student</label>
            <select
              value={studentId}
              onChange={e => setStudentId(Number(e.target.value))}
              className="px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring min-w-[200px]"
            >
              <option value="">Select student...</option>
              {students?.content?.map(s => (
                <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.studentId})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">Course</label>
            <select
              value={courseId}
              onChange={e => setCourseId(Number(e.target.value))}
              className="px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring min-w-[200px]"
            >
              <option value="">Select course...</option>
              {courses?.content?.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
              ))}
            </select>
          </div>
          <button
            onClick={() => enroll.mutate()}
            disabled={!studentId || !courseId || enroll.isPending}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 disabled:opacity-50 transition-all"
          >
            <UserPlus className="w-4 h-4" />
            {enroll.isPending ? 'Enrolling...' : 'Enroll'}
          </button>
        </div>
      </div>

      {/* Enrollment list */}
      {studentId ? (
        <DataTable
          data={enrollments?.content ?? []}
          columns={columns}
          totalElements={enrollments?.totalElements ?? 0}
          page={page}
          size={20}
          loading={isLoading}
          onPageChange={setPage}
          emptyMessage="No enrollments found for this student"
          actions={(e: Enrollment) =>
            e.status === 'ENROLLED' ? (
              <button
                onClick={() => setDropId(e.id)}
                className="flex items-center gap-1 px-2.5 py-1 text-xs font-medium text-red-600 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 rounded-lg transition-colors"
              >
                <UserMinus className="w-3.5 h-3.5" />
                Drop
              </button>
            ) : null
          }
        />
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl mb-3">🎓</div>
          <p>Select a student to view their enrollments</p>
        </div>
      )}

      <ConfirmDialog
        open={dropId !== null}
        title="Drop Enrollment"
        description="Are you sure you want to drop this student from the course?"
        confirmLabel="Drop"
        variant="destructive"
        loading={drop.isPending}
        onConfirm={() => { if (dropId) drop.mutate(dropId) }}
        onCancel={() => setDropId(null)}
      />
    </div>
  )
}
