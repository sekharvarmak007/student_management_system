import { useState } from 'react'
import { Plus, Pencil, Trash2, Eye } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useStudents, useDeleteStudent } from '@/hooks/useStudents'
import DataTable from '@/components/DataTable'
import ConfirmDialog from '@/components/ConfirmDialog'
import { getStatusColor, formatDate } from '@/lib/utils'
import type { Student } from '@/types'
import StudentForm from './StudentForm'

export default function StudentsPage() {
  const navigate = useNavigate()
  const [page, setPage] = useState(0)
  const [search, setSearch] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editStudent, setEditStudent] = useState<Student | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)

  const { data, isLoading } = useStudents({ search, page, size: 20 })
  const deleteStudent = useDeleteStudent()

  const columns = [
    {
      key: 'studentId',
      header: 'ID',
      render: (v: string) => <span className="font-mono text-xs font-medium text-primary">{v}</span>,
    },
    {
      key: 'firstName',
      header: 'Name',
      render: (_: string, row: Student) => (
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
            {row.firstName?.charAt(0)}{row.lastName?.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-foreground text-sm">{row.firstName} {row.lastName}</p>
            <p className="text-xs text-muted-foreground">{row.email}</p>
          </div>
        </div>
      ),
    },
    { key: 'departmentName', header: 'Department' },
    {
      key: 'status',
      header: 'Status',
      render: (v: string) => (
        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(v)}`}>
          {v}
        </span>
      ),
    },
    {
      key: 'gpa',
      header: 'GPA',
      render: (v?: number) => (
        <span className="font-semibold">{v?.toFixed(2) ?? '—'}</span>
      ),
    },
    {
      key: 'createdAt',
      header: 'Enrolled',
      render: (v: string) => formatDate(v),
    },
  ]

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Students</h1>
          <p className="text-muted-foreground text-sm mt-0.5">
            Manage student records and profiles
          </p>
        </div>
        <button
          onClick={() => { setEditStudent(null); setShowForm(true) }}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 transition-all"
        >
          <Plus className="w-4 h-4" />
          Add Student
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
        searchPlaceholder="Search by name, email, or student ID..."
        emptyMessage="No students found. Add your first student!"
        actions={(student: Student) => (
          <>
            <button
              onClick={() => navigate(`/students/${student.id}`)}
              className="p-1.5 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 transition-colors"
              title="View details"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              onClick={() => { setEditStudent(student); setShowForm(true) }}
              className="p-1.5 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-900/20 text-amber-600 transition-colors"
              title="Edit"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDeleteId(student.id)}
              className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      />

      {/* Student form modal */}
      {showForm && (
        <StudentForm
          student={editStudent}
          onClose={() => { setShowForm(false); setEditStudent(null) }}
        />
      )}

      {/* Delete confirm */}
      <ConfirmDialog
        open={deleteId !== null}
        title="Delete Student"
        description="This will permanently delete the student record. This action cannot be undone."
        confirmLabel="Delete"
        variant="destructive"
        loading={deleteStudent.isPending}
        onConfirm={() => {
          if (deleteId) deleteStudent.mutate(deleteId, { onSuccess: () => setDeleteId(null) })
        }}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  )
}
