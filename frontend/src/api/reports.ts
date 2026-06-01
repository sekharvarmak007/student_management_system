import api from './axios'

export const reportsApi = {
  exportStudentsPdf: () =>
    api.get('/reports/students/pdf', { responseType: 'blob' }).then(r => r.data),

  exportStudentsExcel: () =>
    api.get('/reports/students/excel', { responseType: 'blob' }).then(r => r.data),

  exportStudentReportPdf: (studentId: number) =>
    api.get(`/reports/students/${studentId}/pdf`, { responseType: 'blob' }).then(r => r.data),
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  window.URL.revokeObjectURL(url)
  document.body.removeChild(a)
}
