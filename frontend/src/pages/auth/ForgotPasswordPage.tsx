import { Link } from 'react-router-dom'
import { GraduationCap, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { authApi } from '@/api/auth'
import { toast } from '@/components/ui/use-toast'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      await authApi.forgotPassword(email)
      setSent(true)
      toast({ title: 'Reset email sent', description: 'Check your inbox for reset instructions' })
    } catch {
      toast({ title: 'Error', description: 'Email not found in our system', variant: 'destructive' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-8">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 mb-10">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold text-foreground">SMS</span>
        </div>

        <h2 className="text-2xl font-bold text-foreground mb-1">Forgot Password</h2>
        <p className="text-muted-foreground mb-8">
          Enter your email and we'll send you reset instructions.
        </p>

        {sent ? (
          <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 rounded-xl border border-emerald-200 dark:border-emerald-800 text-center">
            <p className="text-emerald-700 dark:text-emerald-400 font-medium">Email sent!</p>
            <p className="text-sm text-muted-foreground mt-1">Check your inbox for the reset link.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">Email address</label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="admin@sms.edu"
                required
                className="w-full px-4 py-3 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 text-sm font-semibold text-white gradient-primary rounded-xl hover:opacity-90 disabled:opacity-60 transition-all"
            >
              {loading ? 'Sending...' : 'Send Reset Email'}
            </button>
          </form>
        )}

        <Link to="/login" className="flex items-center gap-2 mt-6 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to login
        </Link>
      </div>
    </div>
  )
}
