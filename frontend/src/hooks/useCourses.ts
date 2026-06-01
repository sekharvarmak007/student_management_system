import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { coursesApi, type CourseParams } from '@/api/courses'
import { toast } from '@/components/ui/use-toast'

export function useCourses(params: CourseParams = {}) {
  return useQuery({
    queryKey: ['courses', params],
    queryFn: () => coursesApi.getAll(params),
  })
}

export function useCourse(id: number) {
  return useQuery({
    queryKey: ['course', id],
    queryFn: () => coursesApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateCourse() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: coursesApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['courses'] })
      toast({ title: 'Course created successfully' })
    },
    onError: (err: any) => {
      toast({ title: err.response?.data?.message || 'Failed to create course', variant: 'destructive' })
    },
  })
}

export function useUpdateCourse() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => coursesApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['courses'] })
      toast({ title: 'Course updated successfully' })
    },
    onError: () => {
      toast({ title: 'Update failed', variant: 'destructive' })
    },
  })
}

export function useDeleteCourse() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: coursesApi.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['courses'] })
      toast({ title: 'Course deleted' })
    },
    onError: () => {
      toast({ title: 'Delete failed', variant: 'destructive' })
    },
  })
}
