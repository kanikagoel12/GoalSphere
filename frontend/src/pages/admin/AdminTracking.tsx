import { useEffect, useState } from 'react'
import { analyticsApi, goalApi } from '@/api/services'
import type { DashboardAnalytics, Goal } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { StatusBadge } from '@/components/ui/badge'

export function AdminTracking() {
  const [analytics, setAnalytics] = useState<DashboardAnalytics | null>(null)
  const [pendingGoals, setPendingGoals] = useState<Goal[]>([])

  useEffect(() => {
    analyticsApi.getDashboard().then(setAnalytics)
    goalApi.getAll().then((g) => setPendingGoals(g.filter((x) => x.status === 'SUBMITTED')))
  }, [])

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Pending Approvals</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-amber-600">{analytics?.pendingApprovals ?? 0}</p>
            <p className="text-sm text-slate-500 mt-1">Goals awaiting manager review</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle>Pending Check-ins</CardTitle></CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-blue-600">{analytics?.pendingCheckins ?? 0}</p>
            <p className="text-sm text-slate-500 mt-1">Incomplete quarterly updates</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Goals Pending Approval</CardTitle></CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-slate-500">
                <th className="pb-2">Employee</th>
                <th className="pb-2">Goal</th>
                <th className="pb-2">Weight</th>
                <th className="pb-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {pendingGoals.map((g) => (
                <tr key={g.id} className="border-b border-slate-50">
                  <td className="py-2">{g.employeeName}</td>
                  <td className="py-2">{g.title}</td>
                  <td className="py-2">{g.weightage}%</td>
                  <td className="py-2"><StatusBadge status={g.status} /></td>
                </tr>
              ))}
              {pendingGoals.length === 0 && (
                <tr><td colSpan={4} className="py-4 text-slate-500 text-center">All caught up!</td></tr>
              )}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  )
}


