import { useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { gradesApi } from '@/api/grades'
import { studentsApi } from '@/api/students'
import { coursesApi } from '@/api/courses'
import { enrollmentsApi } from '@/api/enrollments'
import DataTable from '@/components/DataTable'
import { toast } from '@/components/ui/use-toast'
import { getGradeColor } from '@/lib/utils'
import type { Grade } from '@/types'
import { Plus, Star } from 'lucide-react'

export default function GradesPage() {
  const qc = useQueryClient()
  const [studentId, setStudentId] = useState<number | ''>('')
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ courseId: '', enrollmentId: '', marksObtained: '', totalMarks: '100' })

  const { data: students } = useQuery({ queryKey: ['students-all'], queryFn: () => studentsApi.getAll({ size: 200 }) })
  const { data: enrollments } = useQuery({
    queryKey: ['enrollments-student-grades', studentId],
    queryFn: () => enrollmentsApi.getByStudent(Number(studentId), { size: 50 }),
    enabled: !!studentId,
  })
  const { data: grades, isLoading } = useQuery({
    queryKey: ['grades-student', studentId],
    queryFn: () => gradesApi.getByStudent(Number(studentId)),
    enabled: !!studentId,
  })
  const { data: gpaData } = useQuery({
    queryKey: ['gpa', studentId],
    queryFn: () => gradesApi.getGpa(Number(studentId)),
    enabled: !!studentId,
  })

  const enterGrade = useMutation({
    mutationFn: (data: any) => gradesApi.enter(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['grades-student', studentId] })
      qc.invalidateQueries({ queryKey: ['gpa', studentId] })
      toast({ title: 'Grade entered successfully' })
      setShowForm(false)
      setForm({ courseId: '', enrollmentId: '', marksObtained: '', totalMarks: '100' })
    },
    onError: (err: any) => toast({ title: err.response?.data?.message || 'Failed', variant: 'destructive' }),
  })

  const columns = [
    { key: 'courseName', header: 'Course' },
    { key: 'marksObtained', header: 'Marks', render: (v: number, r: Grade) => `${v}/${r.totalMarks}` },
    { key: 'percentage', header: '%', render: (v: number) => `${v?.toFixed(1)}%` },
    {
      key: 'gradeLetter',
      header: 'Grade',
      render: (v: string) => (
        <span className={`text-lg font-bold ${getGradeColor(v)}`}>{v}</span>
      ),
    },
    { key: 'gradePoints', header: 'Points', render: (v: number) => v?.toFixed(1) },
    { key: 'semester', header: 'Semester' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Grades</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Enter and view student grades</p>
        </div>
      </div>

      {/* Student selector + GPA */}
      <div className="bg-card border border-border rounded-2xl p-5">
        <div className="flex flex-wrap gap-4 items-center justify-between">
          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1.5">Select Student</label>
            <select
              value={studentId}
              onChange={e => setStudentId(Number(e.target.value))}
              className="px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring min-w-[250px]"
            >
              <option value="">Choose student...</option>
              {students?.content?.map(s => (
                <option key={s.id} value={s.id}>{s.firstName} {s.lastName} ({s.studentId})</option>
              ))}
            </select>
          </div>

          {studentId && gpaData && (
            <div className="flex items-center gap-3">
              <Star className="w-5 h-5 text-amber-500" />
              <div>
                <p className="text-xs text-muted-foreground">Cumulative GPA</p>
                <p className="text-2xl font-bold text-gradient">{gpaData.gpa?.toFixed(2)}</p>
              </div>
            </div>
          )}

          {studentId && (
            <button
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 transition-all"
            >
              <Plus className="w-4 h-4" />
              Enter Grade
            </button>
          )}
        </div>
      </div>

      {/* Grade entry form */}
      {showForm && studentId && (
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Enter Grade</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Course</label>
              <select
                value={form.courseId}
                onChange={e => {
                  const enr = enrollments?.content?.find(en => en.courseId === Number(e.target.value))
                  setForm(f => ({ ...f, courseId: e.target.value, enrollmentId: enr?.id?.toString() ?? '' }))
                }}
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select course</option>
                {enrollments?.content?.filter(e => e.status === 'ENROLLED').map(e => (
                  <option key={e.courseId} value={e.courseId}>{e.courseName}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Marks Obtained</label>
              <input type="number" value={form.marksObtained}
                onChange={e => setForm(f => ({ ...f, marksObtained: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="e.g. 85" />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">Total Marks</label>
              <input type="number" value={form.totalMarks}
                onChange={e => setForm(f => ({ ...f, totalMarks: e.target.value }))}
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring"
                placeholder="100" />
            </div>
            <div className="flex items-end gap-2">
              <button
                onClick={() => enterGrade.mutate({
                  studentId: Number(studentId),
                  courseId: Number(form.courseId),
                  enrollmentId: Number(form.enrollmentId),
                  marksObtained: Number(form.marksObtained),
                  totalMarks: Number(form.totalMarks),
                })}
                disabled={!form.courseId || !form.marksObtained || enterGrade.isPending}
                className="px-4 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 disabled:opacity-50 transition-all"
              >
                {enterGrade.isPending ? 'Saving...' : 'Save'}
              </button>
              <button onClick={() => setShowForm(false)}
                className="px-3 py-2 text-sm text-muted-foreground bg-muted rounded-xl hover:bg-accent transition-colors">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {studentId ? (
        <DataTable
          data={grades ?? []}
          columns={columns}
          loading={isLoading}
          emptyMessage="No grades recorded for this student"
        />
      ) : (
        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-2xl mb-3">🏆</div>
          <p>Select a student to view grades and GPA</p>
        </div>
      )}
    </div>
  )
}
