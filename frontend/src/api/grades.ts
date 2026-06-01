import api from './axios'
import type { Grade, PageResponse } from '@/types'

export const gradesApi = {
  enter: (data: {
    studentId: number
    courseId: number
    enrollmentId: number
    marksObtained: number
    totalMarks: number
    semester?: string
    academicYear?: string
    remarks?: string
  }) => api.post<Grade>('/grades', data).then(r => r.data),

  update: (id: number, data: Partial<Grade>) =>
    api.put<Grade>(`/grades/${id}`, data).then(r => r.data),

  getById: (id: number) =>
    api.get<Grade>(`/grades/${id}`).then(r => r.data),

  getByStudent: (studentId: number) =>
    api.get<Grade[]>(`/grades/student/${studentId}`).then(r => r.data),

  getByCourse: (courseId: number, params = {}) =>
    api.get<PageResponse<Grade>>(`/grades/course/${courseId}`, { params }).then(r => r.data),

  getGpa: (studentId: number) =>
    api.get<{ gpa: number }>(`/grades/gpa/student/${studentId}`).then(r => r.data),
}
