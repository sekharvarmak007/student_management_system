import api from './axios'
import type { Enrollment, PageResponse } from '@/types'

export const enrollmentsApi = {
  enroll: (studentId: number, courseId: number) =>
    api.post<Enrollment>('/enrollments', { studentId, courseId }).then(r => r.data),

  drop: (enrollmentId: number) =>
    api.patch<Enrollment>(`/enrollments/${enrollmentId}/drop`).then(r => r.data),

  getById: (id: number) =>
    api.get<Enrollment>(`/enrollments/${id}`).then(r => r.data),

  getByStudent: (studentId: number, params = {}) =>
    api.get<PageResponse<Enrollment>>(`/enrollments/student/${studentId}`, { params }).then(r => r.data),

  getByCourse: (courseId: number, params = {}) =>
    api.get<PageResponse<Enrollment>>(`/enrollments/course/${courseId}`, { params }).then(r => r.data),
}
