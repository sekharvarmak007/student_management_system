import api from './axios'
import type { Student, PageResponse } from '@/types'

export interface StudentParams {
  search?: string
  departmentId?: number
  status?: string
  page?: number
  size?: number
  sort?: string
}

export const studentsApi = {
  getAll: (params: StudentParams = {}) =>
    api.get<PageResponse<Student>>('/students', { params }).then(r => r.data),

  getById: (id: number) =>
    api.get<Student>(`/students/${id}`).then(r => r.data),

  getByStudentId: (studentId: string) =>
    api.get<Student>(`/students/code/${studentId}`).then(r => r.data),

  create: (data: Partial<Student> & { password: string }) =>
    api.post<Student>('/students', data).then(r => r.data),

  update: (id: number, data: Partial<Student>) =>
    api.put<Student>(`/students/${id}`, data).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/students/${id}`),

  uploadPhoto: (id: number, file: File) => {
    const formData = new FormData()
    formData.append('photo', file)
    return api.post<Student>(`/students/${id}/photo`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }).then(r => r.data)
  },
}
