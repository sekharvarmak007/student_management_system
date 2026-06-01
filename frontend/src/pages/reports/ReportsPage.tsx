import { useState } from 'react'
import { reportsApi, downloadBlob } from '@/api/reports'
import { toast } from '@/components/ui/use-toast'
import { FileText, Table, Download, Loader } from 'lucide-react'

interface ReportCard {
  id: string
  title: string
  description: string
  icon: React.ElementType
  actions: { label: string; format: string; handler: () => Promise<Blob> }[]
}

export default function ReportsPage() {
  const [loading, setLoading] = useState<string | null>(null)

  const download = async (key: string, filename: string, handler: () => Promise<Blob>) => {
    setLoading(key)
    try {
      const blob = await handler()
      downloadBlob(blob, filename)
      toast({ title: `${filename} downloaded successfully` })
    } catch {
      toast({ title: 'Download failed', variant: 'destructive' })
    } finally {
      setLoading(null)
    }
  }

  const reports: ReportCard[] = [
    {
      id: 'students',
      title: 'Student Directory',
      description: 'Complete list of all registered students with academic details',
      icon: FileText,
      actions: [
        {
          label: 'Export PDF',
          format: 'pdf',
          handler: () => reportsApi.exportStudentsPdf(),
        },
        {
          label: 'Export Excel',
          format: 'excel',
          handler: () => reportsApi.exportStudentsExcel(),
        },
      ],
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports</h1>
        <p className="text-muted-foreground text-sm mt-0.5">Export student data and institutional reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {reports.map(report => (
          <div key={report.id} className="bg-card border border-border rounded-2xl p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                <report.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{report.title}</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{report.description}</p>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              {report.actions.map(action => {
                const key = `${report.id}-${action.format}`
                const isLoading = loading === key

                return (
                  <button
                    key={action.format}
                    onClick={() => download(key, `${report.id}.${action.format === 'excel' ? 'xlsx' : 'pdf'}`, action.handler)}
                    disabled={isLoading}
                    className="flex items-center justify-between px-4 py-2.5 text-sm font-medium bg-muted hover:bg-accent rounded-xl transition-colors disabled:opacity-60"
                  >
                    <div className="flex items-center gap-2">
                      {action.format === 'pdf' ? (
                        <FileText className="w-4 h-4 text-red-500" />
                      ) : (
                        <Table className="w-4 h-4 text-emerald-500" />
                      )}
                      {action.label}
                    </div>
                    {isLoading ? (
                      <Loader className="w-4 h-4 animate-spin text-muted-foreground" />
                    ) : (
                      <Download className="w-4 h-4 text-muted-foreground" />
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        ))}

        {/* Coming soon cards */}
        {['Enrollment Report', 'Attendance Report', 'Grade Report'].map(title => (
          <div key={title} className="bg-card border border-dashed border-border rounded-2xl p-6 opacity-60">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                <FileText className="w-5 h-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground">{title}</h3>
                <span className="text-xs text-primary font-medium">Coming soon</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
