import api from './axios'
import type { Course, PageResponse } from '@/types'

export interface CourseParams {
  search?: string
  departmentId?: number
  status?: string
  page?: number
  size?: number
}

export const coursesApi = {
  getAll: (params: CourseParams = {}) =>
    api.get<PageResponse<Course>>('/courses', { params }).then(r => r.data),

  getById: (id: number) =>
    api.get<Course>(`/courses/${id}`).then(r => r.data),

  create: (data: Partial<Course>) =>
    api.post<Course>('/courses', data).then(r => r.data),

  update: (id: number, data: Partial<Course>) =>
    api.put<Course>(`/courses/${id}`, data).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/courses/${id}`),

  assignTeacher: (courseId: number, teacherId: number) =>
    api.patch<Course>(`/courses/${courseId}/teacher`, { teacherId }).then(r => r.data),
}
