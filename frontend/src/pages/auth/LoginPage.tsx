import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { loginSchema, type LoginFormData } from '@/lib/validations'
import { useLogin } from '@/hooks/useAuth'
import { GraduationCap, Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function LoginPage() {
  const login = useLogin()
  const [showPass, setShowPass] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  const onSubmit = (data: LoginFormData) => {
    login.mutate(data)
  }

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left — branding panel */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 gradient-primary p-12 text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <GraduationCap className="w-6 h-6" />
          </div>
          <span className="text-xl font-bold">SMS</span>
        </div>

        <div>
          <h1 className="text-4xl font-bold leading-tight mb-4">
            Student Management<br />System
          </h1>
          <p className="text-white/80 text-lg leading-relaxed">
            A modern, full-featured platform for managing students, courses,
            attendance, grades and analytics — all in one place.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-10">
            {[
              { label: 'Students', value: '2,500+' },
              { label: 'Courses', value: '150+' },
              { label: 'Attendance Rate', value: '92%' },
              { label: 'Average GPA', value: '3.4' },
            ].map(stat => (
              <div key={stat.label} className="bg-white/10 rounded-2xl p-4 backdrop-blur-sm">
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-white/70 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-white/50 text-sm">© 2025 Student Management System</p>
      </div>

      {/* Right — login form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="flex items-center gap-3 mb-10 lg:hidden">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-foreground">SMS</span>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-1">Welcome back</h2>
            <p className="text-muted-foreground">Sign in to your account to continue</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Username
              </label>
              <input
                {...register('username')}
                type="text"
                placeholder="Enter your username"
                autoComplete="username"
                className="w-full px-4 py-3 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
              />
              {errors.username && (
                <p className="mt-1 text-xs text-destructive">{errors.username.message}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  {...register('password')}
                  type={showPass ? 'text' : 'password'}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full px-4 py-3 pr-11 text-sm bg-background border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-end">
              <Link to="/forgot-password" className="text-sm text-primary hover:underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={login.isPending}
              className="w-full py-3 text-sm font-semibold text-white gradient-primary rounded-xl hover:opacity-90 active:scale-95 transition-all disabled:opacity-60"
            >
              {login.isPending ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-4 text-center text-sm">
            <span className="text-muted-foreground font-medium">Don't have an account? </span>
            <Link to="/register" className="text-primary hover:underline font-semibold">
              Register here
            </Link>
          </div>

          <div className="mt-8 p-4 bg-muted rounded-xl">
            <p className="text-xs font-medium text-muted-foreground mb-2">Default Credentials</p>
            <div className="space-y-1 text-xs text-foreground font-mono">
              <p>Username: <span className="font-semibold">admin</span></p>
              <p>Password: <span className="font-semibold">Admin@123</span></p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
