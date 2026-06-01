import { useMutation } from '@tanstack/react-query'
import { authApi } from '@/api/auth'
import { useAuthStore } from '@/store/authStore'
import { useNavigate } from 'react-router-dom'
import { toast } from '@/components/ui/use-toast'

export function useLogin() {
  const { login } = useAuthStore()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      authApi.login(username, password),
    onSuccess: (data) => {
      login(data)
      toast({ title: 'Welcome back!', description: `Logged in as ${data.fullName}` })
      navigate('/dashboard')
    },
    onError: () => {
      toast({
        title: 'Login failed',
        description: 'Invalid username or password',
        variant: 'destructive',
      })
    },
  })
}

export function useLogout() {
  const { logout } = useAuthStore()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: () => authApi.logout(),
    onSettled: () => {
      logout()
      navigate('/login')
      toast({ title: 'Logged out successfully' })
    },
  })
}

export function useRegister() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (data: any) => authApi.register(data),
    onSuccess: () => {
      toast({
        title: 'Registration successful!',
        description: 'You can now log in with your credentials.',
      })
      navigate('/login')
    },
    onError: (error: any) => {
      const message = error.response?.data?.message || 'Registration failed. Please check the details.'
      toast({
        title: 'Registration failed',
        description: message,
        variant: 'destructive',
      })
    },
  })
}
