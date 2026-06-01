import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import { useCourses, useDeleteCourse } from '@/hooks/useCourses'
import DataTable from '@/components/DataTable'
import ConfirmDialog from '@/components/ConfirmDialog'
import CourseForm from './CourseForm'
import { getStatusColor } from '@/lib/utils'
import type { Course } from '@/types'

export default function CoursesPage() {
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editCourse, setEditCourse] = useState<Course | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const { data, isLoading } = useCourses({ search, page, size: 20 })
  const deleteCourse = useDeleteCourse()

  const columns = [
    {
      key: 'code',
      header: 'Code',
      render: (v: string) => <span className="font-mono text-xs font-semibold text-primary">{v}</span>,
    },
    {
      key: 'name',
      header: 'Course Name',
      render: (v: string, row: Course) => (
        <div>
          <p className="font-medium text-sm text-foreground">{v}</p>
          <p className="text-xs text-muted-foreground">{row.departmentName}</p>
        </div>
      ),
    },
    { key: 'creditHours', header: 'Credits', render: (v: number) => `${v} hrs` },
    { key: 'teacherName', header: 'Teacher' },
    {
      key: 'enrolledCount',
      header: 'Enrolled',
      render: (v: number, row: Course) => (
        <span>
          {v}
          {row.maxStudents ? <span className="text-muted-foreground">/{row.maxStudents}</span> : ''}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (v: string) => (
        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(v)}`}>
          {v}
        </span>
      ),
    },
    { key: 'semester', header: 'Semester' },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Courses</h1>
          <p className="text-muted-foreground text-sm mt-0.5">Manage course catalog and assignments</p>
        </div>
        <button
          onClick={() => { setEditCourse(null); setShowForm(true) }}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Course
        </button>
      </div>

      <DataTable
        data={data?.content ?? []}
        columns={columns}
        totalElements={data?.totalElements ?? 0}
        page={page}
        size={20}
        loading={isLoading}
        onPageChange={setPage}
        onSearch={setSearch}
        searchPlaceholder="Search courses..."
        actions={(course: Course) => (
          <>
            <button
              onClick={() => { setEditCourse(course); setShowForm(true) }}
              className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-600 transition-colors"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDeleteId(course.id)}
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      />

      {showForm && (
        <CourseForm
          course={editCourse}
          onClose={() => { setShowForm(false); setEditCourse(null) }}
        />
      )}

      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Course"
        description="This will delete the course and all related enrollments."
        confirmLabel="Delete"
        variant="destructive"
        loading={deleteCourse.isPending}
        onConfirm={() => {
          if (deleteId) deleteCourse.mutate(deleteId, { onSuccess: () => setDeleteId(null) })
        }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
