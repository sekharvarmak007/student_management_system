import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { studentsApi, type StudentParams } from '@/api/students'
import { toast } from '@/components/ui/use-toast'

export function useStudents(params: StudentParams = {}) {
  return useQuery({
    queryKey: ['students', params],
    queryFn: () => studentsApi.getAll(params),
  })
}

export function useStudent(id: number) {
  return useQuery({
    queryKey: ['student', id],
    queryFn: () => studentsApi.getById(id),
    enabled: !!id,
  })
}

export function useCreateStudent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentsApi.create,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['students'] })
      toast({ title: 'Student registered successfully' })
    },
    onError: (err: any) => {
      toast({
        title: 'Failed to register student',
        description: err.response?.data?.message || 'Unknown error',
        variant: 'destructive',
      })
    },
  })
}

export function useUpdateStudent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: any }) => studentsApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['students'] })
      toast({ title: 'Student updated successfully' })
    },
    onError: (err: any) => {
      toast({
        title: 'Update failed',
        description: err.response?.data?.message,
        variant: 'destructive',
      })
    },
  })
}

export function useDeleteStudent() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: studentsApi.delete,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['students'] })
      toast({ title: 'Student deleted successfully' })
    },
    onError: () => {
      toast({ title: 'Delete failed', variant: 'destructive' })
    },
  })
}
