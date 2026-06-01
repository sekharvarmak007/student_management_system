import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { attendanceApi } from '@/api/attendance'
import { studentsApi } from '@/api/students'
import { coursesApi } from '@/api/courses'
import DataTable from '@/components/DataTable'
import { toast } from '@/components/ui/use-toast'
import { getStatusColor } from '@/lib/utils'
import type { Attendance } from '@/types'
import { CheckSquare, Save } from 'lucide-react'

const statusOptions = ['PRESENT', 'ABSENT', 'LATE', 'EXCUSED']

export default function AttendancePage() {
  const qc = useQueryClient()
  const [courseId, setCourseId] = useState<number | ''>('')
  const [date, setDate] = useState(new Date().toISOString().split('T')[0])
  const [page, setPage] = useState(0)
  const [bulkStatus, setBulkStatus] = useState<Record<number, string>>({})

  const { data: courses } = useQuery({ queryKey: ['courses-all'], queryFn: () => coursesApi.getAll({ size: 200 }) })
  const { data: attendance, isLoading, refetch } = useQuery({
    queryKey: ['attendance', courseId, date, page],
    queryFn: () => courseId ? attendanceApi.getByCourseAndDate(Number(courseId), date, { page, size: 50 }) : null,
    enabled: !!courseId,
  })

  // Also fetch enrolled students for the course
  const { data: enrollments } = useQuery({
    queryKey: ['enrollments-course', courseId],
    queryFn: () => courseId
      ? import('@/api/enrollments').then(m => m.enrollmentsApi.getByCourse(Number(courseId), { size: 200 }))
      : null,
    enabled: !!courseId,
  })

  const markBulk = useMutation({
    mutationFn: (records: any[]) => attendanceApi.markBulk(records),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['attendance'] })
      toast({ title: 'Attendance saved successfully' })
      setBulkStatus({})
    },
    onError: () => toast({ title: 'Failed to save attendance', variant: 'destructive' }),
  })

  const handleSaveBulk = () => {
    const records = Object.entries(bulkStatus).map(([sid, status]) => ({
      studentId: Number(sid),
      courseId: Number(courseId),
      attendanceDate: date,
      status,
    }))
    if (records.length) markBulk.mutate(records)
  }

  const columns = [
    { key: 'studentName', header: 'Student' },
    {
      key: 'status',
      header: 'Status',
      render: (v: string) => (
        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(v)}`}>
          {v}
        </span>
      ),
    },
    { key: 'remarks', header: 'Remarks' },
    { key: 'markedBy', header: 'Marked By' },
  ]

  const students = enrollments?.content ?? []

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Mark and view daily attendance</p>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex flex-wrap gap-4 items-end">
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Course</label>
            <select
              value={courseId}
              onChange={e => { setCourseId(Number(e.target.value)); setBulkStatus({}) }}
              className="px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring min-w-[220px]"
            >
              <option value="">Select course...</option>
              {courses?.content?.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.code})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              className="px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          {Object.keys(bulkStatus).length > 0 && (
            <button
              onClick={handleSaveBulk}
              disabled={markBulk.isPending}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 disabled:opacity-60"
            >
              <Save className="w-4 h-4" />
              Save {Object.keys(bulkStatus).length} Records
            </button>
          )}
        </div>
      </div>

      {/* Bulk mark section */}
      {courseId && students.length > 0 && (
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">
            <CheckSquare className="w-4 h-4 inline mr-2" />
            Mark Attendance — {students.length} enrolled students
          </h3>
          <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-thin">
            {students.map(e => (
              <div key={e.studentId} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm font-medium text-foreground">{e.studentName}</p>
                  <p className="text-xs text-muted-foreground">{e.studentCode}</p>
                </div>
                <div className="flex gap-1">
                  {statusOptions.map(s => (
                    <button
                      key={s}
                      onClick={() => setBulkStatus(prev => ({ ...prev, [e.studentId]: s }))}
                      className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors ${
                        bulkStatus[e.studentId] === s
                          ? 'gradient-primary text-white'
                          : 'bg-muted text-muted-foreground hover:bg-accent'
                      }`}
                    >
                      {s.slice(0, 2)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attendance records */}
      {courseId && (
        <DataTable
          data={attendance?.content ?? []}
          columns={columns}
          totalElements={attendance?.totalElements ?? 0}
          page={page}
          size={50}
          loading={isLoading}
          onPageChange={setPage}
          emptyMessage="No attendance records for this date"
        />
      )}

      {!courseId && (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl mb-3">📋</div>
          <p>Select a course to view and mark attendance</p>
        </div>
      )}
    </div>
  )
}
