import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { studentSchema, type StudentFormData } from '@/lib/validations'
import { useCreateStudent, useUpdateStudent } from '@/hooks/useStudents'
import { X } from 'lucide-react'
import type { Student } from '@/types'

interface StudentFormProps {
  student?: Student | null
  onClose: () => void
}

export default function StudentForm({ student, onClose }: StudentFormProps) {
  const create = useCreateStudent()
  const update = useUpdateStudent()
  const isEdit = !!student

  const { register, handleSubmit, formState: { errors } } = useForm<StudentFormData>({
    resolver: zodResolver(studentSchema),
    defaultValues: student ? {
      studentId: student.studentId,
      username: student.username,
      email: student.email,
      firstName: student.firstName,
      lastName: student.lastName,
      phone: student.phone,
      gender: student.gender as any,
      address: student.address,
      enrollmentYear: student.enrollmentYear,
      graduationYear: student.graduationYear,
      status: student.status,
    } : {},
  })

  const onSubmit = (data: StudentFormData) => {
    if (isEdit && student) {
      update.mutate(
        { id: student.id, data },
        { onSuccess: onClose }
      )
    } else {
      create.mutate(data as any, { onSuccess: onClose })
    }
  }

  const field = (label: string, name: keyof StudentFormData, type = 'text', placeholder = '') => (
    <div>
      <label className="block text-sm font-medium text-foreground mb-1.5">{label}</label>
      <input
        {...register(name)}
        type={type}
        placeholder={placeholder}
        className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
      />
      {errors[name] && (
        <p className="mt-1 text-xs text-destructive">{errors[name]?.message as string}</p>
      )}
    </div>
  )

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            {isEdit ? 'Edit Student' : 'Register New Student'}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto scrollbar-thin">
          <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {field('Student ID *', 'studentId', 'text', 'e.g. STU-2024-001')}
            {!isEdit && field('Username *', 'username', 'text', 'login username')}
            {field('Email *', 'email', 'email', 'student@university.edu')}
            {!isEdit && field('Password *', 'password', 'password', 'min. 8 characters')}
            {field('First Name *', 'firstName')}
            {field('Last Name *', 'lastName')}
            {field('Phone', 'phone', 'tel')}
            {field('Date of Birth', 'dateOfBirth', 'date')}

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Gender</label>
              <select {...register('gender')}
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
              <select {...register('status')}
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="GRADUATED">Graduated</option>
                <option value="SUSPENDED">Suspended</option>
                <option value="DROPPED">Dropped</option>
              </select>
            </div>

            {field('Enrollment Year', 'enrollmentYear', 'number')}
            {field('Graduation Year', 'graduationYear', 'number')}

            <div className="sm:col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1.5">Address</label>
              <textarea
                {...register('address')}
                rows={2}
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border">
            <button type="button" onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-foreground bg-muted hover:bg-accent rounded-xl transition-colors">
              Cancel
            </button>
            <button type="submit"
              disabled={create.isPending || update.isPending}
              className="px-5 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 disabled:opacity-60 transition-all">
              {(create.isPending || update.isPending) ? 'Saving...' : isEdit ? 'Update Student' : 'Register Student'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
