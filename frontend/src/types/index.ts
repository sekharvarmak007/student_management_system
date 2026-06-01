// Core types for the SMS frontend

export interface TokenResponse {
  accessToken: string
  refreshToken: string
  tokenType: string
  expiresIn: number
  username: string
  email: string
  fullName: string
  roles: string[]
}

export interface User {
  id: number
  username: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  profilePhotoUrl?: string
  roles: string[]
  enabled: boolean
}

export interface Student {
  id: number
  studentId: string
  userId: number
  username: string
  email: string
  firstName: string
  lastName: string
  phone?: string
  profilePhotoUrl?: string
  departmentId?: number
  departmentName?: string
  dateOfBirth?: string
  gender?: string
  address?: string
  enrollmentYear?: number
  graduationYear?: number
  status: 'ACTIVE' | 'INACTIVE' | 'GRADUATED' | 'SUSPENDED' | 'DROPPED'
  gpa?: number
  createdAt: string
}

export interface Course {
  id: number
  code: string
  name: string
  description?: string
  creditHours: number
  departmentId?: number
  departmentName?: string
  teacherId?: number
  teacherName?: string
  maxStudents?: number
  enrolledCount: number
  syllabusUrl?: string
  status: 'ACTIVE' | 'INACTIVE' | 'ARCHIVED'
  semester?: string
  academicYear?: string
  createdAt: string
}

export interface Department {
  id: number
  name: string
  code: string
  description?: string
}

export interface Enrollment {
  id: number
  studentId: number
  studentName: string
  studentCode: string
  courseId: number
  courseName: string
  courseCode: string
  status: 'ENROLLED' | 'DROPPED' | 'COMPLETED' | 'WAITLISTED'
  enrolledAt: string
  droppedAt?: string
}

export interface Attendance {
  id: number
  studentId: number
  studentName: string
  courseId: number
  courseName: string
  attendanceDate: string
  status: 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED'
  remarks?: string
  markedBy?: string
}

export interface AttendanceSummary {
  studentId: number
  studentName: string
  courseId: number
  courseName: string
  totalClasses: number
  present: number
  absent: number
  late: number
  excused: number
  attendancePercentage: number
}

export interface Grade {
  id: number
  studentId: number
  studentName: string
  courseId: number
  courseName: string
  marksObtained: number
  totalMarks: number
  percentage: number
  gradeLetter: string
  gradePoints: number
  semester?: string
  academicYear?: string
  remarks?: string
}

export interface AnalyticsDashboard {
  totalStudents: number
  activeStudents: number
  totalCourses: number
  activeEnrollments: number
  averageGpa: number
  enrollmentTrend: Array<{ month: string; count: number }>
  studentsByDepartment: Array<{ department: string; count: number }>
  attendancePerCourse: Array<{ course: string; percentage: number }>
  gradeDistribution: Array<{ grade: string; count: number }>
}

export interface PageResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
}

export interface ApiError {
  timestamp: string
  status: number
  error: string
  message: string
  validationErrors?: Record<string, string>
}

export type Role = 'ROLE_ADMIN' | 'ROLE_TEACHER' | 'ROLE_STUDENT'
