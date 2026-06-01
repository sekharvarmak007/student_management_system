import { useParams, useNavigate } from 'react-router-dom'
import { useStudent } from '@/hooks/useStudents'
import { ArrowLeft, Mail, Phone, MapPin, Calendar, GraduationCap } from 'lucide-react'
import { getStatusColor, getInitials, formatDate } from '@/lib/utils'

export default function StudentDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: student, isLoading } = useStudent(Number(id))

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="skeleton h-8 w-40 rounded" />
        <div className="skeleton h-48 rounded-2xl" />
        <div className="skeleton h-32 rounded-2xl" />
      </div>
    )
  }

  if (!student) {
    return <div className="text-center text-muted-foreground py-20">Student not found</div>
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Students
      </button>

      {/* Profile card */}
      <div className="bg-card border border-border rounded-2xl overflow-hidden">
        <div className="h-28 gradient-primary" />
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-12 mb-4">
            <div className="w-20 h-20 rounded-2xl gradient-primary border-4 border-card flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
              {student.profilePhotoUrl ? (
                <img src={student.profilePhotoUrl} alt="" className="w-full h-full object-cover rounded-xl" />
              ) : (
                getInitials(`${student.firstName} ${student.lastName}`)
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-foreground">
                  {student.firstName} {student.lastName}
                </h1>
                <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(student.status)}`}>
                  {student.status}
                </span>
              </div>
              <p className="text-muted-foreground text-sm font-mono">{student.studentId}</p>
            </div>
            {student.gpa !== undefined && (
              <div className="text-center">
                <p className="text-3xl font-bold text-gradient">{student.gpa?.toFixed(2)}</p>
                <p className="text-xs text-muted-foreground">GPA</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {student.email && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{student.email}</span>
              </div>
            )}
            {student.phone && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>{student.phone}</span>
              </div>
            )}
            {student.address && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0" />
                <span className="truncate">{student.address}</span>
              </div>
            )}
            {student.departmentName && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <GraduationCap className="w-4 h-4 flex-shrink-0" />
                <span>{student.departmentName}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Academic Information</h3>
          <div className="space-y-3">
            {[
              { label: 'Enrollment Year', value: student.enrollmentYear },
              { label: 'Graduation Year', value: student.graduationYear },
              { label: 'Department', value: student.departmentName },
              { label: 'Student ID', value: student.studentId },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{item.label}</span>
                <span className="text-sm font-medium text-foreground">{item.value ?? '—'}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5">
          <h3 className="text-sm font-semibold text-foreground mb-4">Personal Information</h3>
          <div className="space-y-3">
            {[
              { label: 'Date of Birth', value: formatDate(student.dateOfBirth) },
              { label: 'Gender', value: student.gender },
              { label: 'Username', value: student.username },
              { label: 'Registered', value: formatDate(student.createdAt) },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{item.label}</span>
                <span className="text-sm font-medium text-foreground">{item.value ?? '—'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
