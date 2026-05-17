import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Target, User, Users, Shield } from 'lucide-react'
import type { UserRole } from '@/types'

const roles: { role: UserRole; label: string; icon: typeof User; desc: string }[] = [
  { role: 'EMPLOYEE', label: 'Login as Employee', icon: User, desc: 'Create goals, submit & check-in' },
  { role: 'MANAGER', label: 'Login as Manager', icon: Users, desc: 'Approve goals & review team' },
  { role: 'ADMIN', label: 'Login as Admin', icon: Shield, desc: 'Analytics & admin controls' },
]

export function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState<UserRole | null>(null)
  const [error, setError] = useState('')

  const handleLogin = async (role: UserRole) => {
    setLoading(role)
    setError('')
    try {
      await login(role)
      navigate(role === 'EMPLOYEE' ? '/employee' : role === 'MANAGER' ? '/manager' : '/admin')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Login failed')
    } finally {
      setLoading(null)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-2xl animate-fade-in">
        <div className="text-center mb-10">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-700 text-white mb-4 shadow-lg">
            <Target className="h-8 w-8" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Goal Setting Portal</h1>
          <p className="text-slate-500 mt-2">Atomberg Enterprise Goal Management</p>
        </div>

        {error && (
          <div className="mb-4 p-4 rounded-lg bg-red-50 text-red-700 text-sm border border-red-200">
            {error}
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          {roles.map(({ role, label, icon: Icon, desc }) => (
            <Card key={role} className="hover:border-blue-300 transition-colors">
              <CardHeader>
                <div className="h-10 w-10 rounded-lg bg-blue-50 flex items-center justify-center mb-2">
                  <Icon className="h-5 w-5 text-blue-700" />
                </div>
                <CardTitle className="text-base">{label}</CardTitle>
                <CardDescription>{desc}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full"
                  disabled={loading !== null}
                  onClick={() => handleLogin(role)}
                >
                  {loading === role ? 'Signing in...' : 'Continue'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}



