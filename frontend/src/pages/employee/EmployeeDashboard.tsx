import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { goalApi } from '@/api/services'
import type { Goal } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Target, TrendingUp, CheckCircle, Clock } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'

export function EmployeeDashboard() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    goalApi.getByEmployee(user.id).then(setGoals).finally(() => setLoading(false))
  }, [user])

  const totalWeight = goals.filter((g) => g.status !== 'REJECTED').reduce((s, g) => s + g.weightage, 0)
  const approved = goals.filter((g) => g.status === 'APPROVED').length
  const submitted = goals.some((g) => g.submitted)
  const q1Updates = goals.flatMap((g) => g.quarterlyUpdates || []).filter((u) => u.quarter === 1)
  const onTrack = q1Updates.filter((u) => u.status === 'ON_TRACK' || u.status === 'COMPLETED').length

  if (loading) return <p className="text-slate-500">Loading dashboard...</p>

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Total Goals', value: goals.length, icon: Target, color: 'bg-blue-50 text-blue-700' },
          { label: 'Weightage', value: `${totalWeight}%`, icon: TrendingUp, color: 'bg-purple-50 text-purple-700' },
          { label: 'Approved', value: approved, icon: CheckCircle, color: 'bg-green-50 text-green-700' },
          { label: 'Q1 On Track', value: `${onTrack}/${q1Updates.length || 0}`, icon: Clock, color: 'bg-amber-50 text-amber-700' },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${stat.color}`}>
                  <stat.icon className="h-5 w-5" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Quarterly Progress</CardTitle>
          <Progress value={totalWeight} className="w-32" />
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500 mb-4">Goal weightage allocation: {totalWeight}% / 100%</p>
          {!submitted && totalWeight < 100 && (
            <p className="text-amber-600 text-sm mb-4">Add goals until total weightage equals 100% before submitting.</p>
          )}
          <Link to="/employee/goals">
            <Button size="sm">Manage Goals</Button>
          </Link>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>My Goals</CardTitle></CardHeader>
        <CardContent>
          <div className="space-y-3">
            {goals.length === 0 ? (
              <p className="text-slate-500 text-sm">No goals yet. Create your first goal.</p>
            ) : (
              goals.map((goal) => (
                <div key={goal.id} className="flex items-center justify-between p-4 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
                  <div>
                    <p className="font-medium">{goal.title}</p>
                    <p className="text-sm text-slate-500">{goal.thrustArea} · {goal.weightage}%</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600">Target: {goal.target}</span>
                    <StatusBadge status={goal.status} />
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

