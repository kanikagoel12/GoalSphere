import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { goalApi, userApi } from '@/api/services'
import type { Goal, User } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Users, Target, Clock, CheckCircle } from 'lucide-react'

export function ManagerDashboard() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [team, setTeam] = useState<User[]>([])

  useEffect(() => {
    if (!user) return
    Promise.all([
      goalApi.getByManager(user.id),
      userApi.getTeam(user.id),
    ]).then(([g, t]) => { setGoals(g); setTeam(t) })
  }, [user])

  const pending = goals.filter((g) => g.status === 'SUBMITTED').length
  const approved = goals.filter((g) => g.status === 'APPROVED').length
  const byEmployee = team.map((emp) => ({
    emp,
    goals: goals.filter((g) => g.employeeId === emp.id),
  }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Team Members', value: team.length, icon: Users },
          { label: 'Total Goals', value: goals.length, icon: Target },
          { label: 'Pending Approval', value: pending, icon: Clock },
          { label: 'Approved', value: approved, icon: CheckCircle },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-6 flex justify-between items-center">
              <div>
                <p className="text-sm text-slate-500">{s.label}</p>
                <p className="text-2xl font-bold">{s.value}</p>
              </div>
              <s.icon className="h-8 w-8 text-blue-600 opacity-60" />
            </CardContent>
          </Card>
        ))}
      </div>

      {byEmployee.map(({ emp, goals: empGoals }) => (
        <Card key={emp.id}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{emp.name}</span>
              <span className="text-sm font-normal text-slate-500">{emp.department}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={empGoals.length ? (empGoals.filter((g) => g.status === 'APPROVED').length / empGoals.length) * 100 : 0} className="mb-4" />
            <div className="space-y-2">
              {empGoals.map((g) => (
                <div key={g.id} className="flex justify-between items-center p-3 rounded-lg border border-slate-100">
                  <div>
                    <p className="font-medium">{g.title}</p>
                    <p className="text-xs text-slate-500">{g.thrustArea} · {g.weightage}%</p>
                  </div>
                  <StatusBadge status={g.status} />
                </div>
              ))}
              {empGoals.length === 0 && <p className="text-sm text-slate-500">No goals</p>}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

