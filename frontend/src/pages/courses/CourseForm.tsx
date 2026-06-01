import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { courseSchema, type CourseFormData } from '@/lib/validations'
import { useCreateCourse, useUpdateCourse } from '@/hooks/useCourses'
import { X } from 'lucide-react'
import type { Course } from '@/types'

interface CourseFormProps {
  course?: Course | null
  onClose: () => void
}

export default function CourseForm({ course, onClose }: CourseFormProps) {
  const create = useCreateCourse()
  const update = useUpdateCourse()
  const isEdit = !!course

  const { register, handleSubmit, formState: { errors } } = useForm<CourseFormData>({
    resolver: zodResolver(courseSchema),
    defaultValues: course ? {
      code: course.code,
      name: course.name,
      description: course.description,
      creditHours: course.creditHours,
      maxStudents: course.maxStudents,
      semester: course.semester,
      academicYear: course.academicYear,
      status: course.status,
    } : { creditHours: 3, status: 'ACTIVE' },
  })

  const onSubmit = (data: CourseFormData) => {
    if (isEdit && course) {
      update.mutate({ id: course.id, data }, { onSuccess: onClose })
    } else {
      create.mutate(data as any, { onSuccess: onClose })
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] flex flex-col animate-fade-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h2 className="text-lg font-semibold text-foreground">
            {isEdit ? 'Edit Course' : 'Create Course'}
          </h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-accent text-muted-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto scrollbar-thin">
          <div className="px-6 py-5 grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Course Code *</label>
              <input {...register('code')} placeholder="CS101"
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring" />
              {errors.code && <p className="mt-1 text-xs text-destructive">{errors.code.message}</p>}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Credit Hours *</label>
              <input {...register('creditHours', { valueAsNumber: true })} type="number" min={1} max={6}
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1.5">Course Name *</label>
              <input {...register('name')} placeholder="Introduction to Programming"
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring" />
              {errors.name && <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>}
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
              <textarea {...register('description')} rows={2}
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Max Students</label>
              <input {...register('maxStudents', { valueAsNumber: true })} type="number"
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Status</label>
              <select {...register('status')}
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="ARCHIVED">Archived</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Semester</label>
              <select {...register('semester')}
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring">
                <option value="">Select semester</option>
                <option value="Fall">Fall</option>
                <option value="Spring">Spring</option>
                <option value="Summer">Summer</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Academic Year</label>
              <input {...register('academicYear')} placeholder="2024-25"
                className="w-full px-3.5 py-2.5 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 px-6 py-4 border-t border-border">
            <button type="button" onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-foreground bg-muted hover:bg-accent rounded-xl transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={create.isPending || update.isPending}
              className="px-5 py-2 text-sm font-medium text-white gradient-primary rounded-xl hover:opacity-90 disabled:opacity-60 transition-all">
              {(create.isPending || update.isPending) ? 'Saving...' : isEdit ? 'Update Course' : 'Create Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
