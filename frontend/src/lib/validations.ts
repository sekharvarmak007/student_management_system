import { z } from 'zod'

export const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(1, 'Password is required'),
})

export const studentSchema = z.object({
  studentId: z.string().min(1, 'Student ID is required').max(20),
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Valid email is required'),
  password: z.string().min(8, 'Password must be at least 8 characters').optional(),
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  phone: z.string().optional(),
  departmentId: z.number().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  address: z.string().optional(),
  enrollmentYear: z.number().min(2000).max(2100).optional(),
  graduationYear: z.number().min(2000).max(2100).optional(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'GRADUATED', 'SUSPENDED', 'DROPPED']).optional(),
})

export const courseSchema = z.object({
  code: z.string().min(1, 'Course code is required').max(20),
  name: z.string().min(1, 'Course name is required').max(100),
  description: z.string().optional(),
  creditHours: z.number().min(1).max(6),
  departmentId: z.number().optional(),
  teacherId: z.number().optional(),
  maxStudents: z.number().min(1).optional(),
  semester: z.string().optional(),
  academicYear: z.string().optional(),
  status: z.enum(['ACTIVE', 'INACTIVE', 'ARCHIVED']).optional(),
})

export const gradeSchema = z.object({
  studentId: z.number(),
  courseId: z.number(),
  enrollmentId: z.number(),
  marksObtained: z.number().min(0),
  totalMarks: z.number().min(1),
  semester: z.string().optional(),
  academicYear: z.string().optional(),
  remarks: z.string().optional(),
})

export const registerSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.string().email('Valid email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  firstName: z.string().min(1, 'First name is required').max(50),
  lastName: z.string().min(1, 'Last name is required').max(50),
  phone: z.string().optional(),
  departmentId: z.number().optional().nullable(),
  dateOfBirth: z.string().optional(),
  gender: z.enum(['Male', 'Female', 'Other']).optional(),
  address: z.string().optional(),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type StudentFormData = z.infer<typeof studentSchema>
export type CourseFormData = z.infer<typeof courseSchema>
export type GradeFormData = z.infer<typeof gradeSchema>
export type RegisterFormData = z.infer<typeof registerSchema>
