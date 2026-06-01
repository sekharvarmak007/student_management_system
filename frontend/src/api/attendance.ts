import api from './axios'
import type { Attendance, AttendanceSummary, PageResponse } from '@/types'

export const attendanceApi = {
  mark: (data: {
    studentId: number
    courseId: number
    attendanceDate: string
    status: string
    remarks?: string
  }) => api.post<Attendance>('/attendance', data).then(r => r.data),

  markBulk: (records: Array<{
    studentId: number
    courseId: number
    attendanceDate: string
    status: string
  }>) => api.post<Attendance[]>('/attendance/bulk', records).then(r => r.data),

  getByCourseAndDate: (courseId: number, date: string, params = {}) =>
    api.get<PageResponse<Attendance>>(`/attendance/course/${courseId}`, {
      params: { date, ...params },
    }).then(r => r.data),

  getByStudentAndCourse: (studentId: number, courseId: number) =>
    api.get<Attendance[]>(`/attendance/student/${studentId}/course/${courseId}`).then(r => r.data),

  getSummary: (studentId: number, courseId: number) =>
    api.get<AttendanceSummary>(`/attendance/summary/student/${studentId}/course/${courseId}`)
      .then(r => r.data),
}
