import { useEffect, useState } from 'react'
import { analyticsApi } from '@/api/services'
import type { DashboardAnalytics } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts'

const COLORS = ['#1e40af', '#3b82f6', '#60a5fa', '#93c5fd', '#16a34a', '#d97706']

export function AdminDashboard() {
  const [data, setData] = useState<DashboardAnalytics | null>(null)

  useEffect(() => {
    analyticsApi.getDashboard().then(setData)
  }, [])

  if (!data) return <p className="text-slate-500">Loading analytics...</p>

  const pieData = data.statusDistribution.map((s) => ({ name: s.status, value: s.count }))

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-4">
        {[
          { label: 'Goal Completion', value: `${data.goalCompletionPercent}%` },
          { label: 'Total Goals', value: data.totalGoals },
          { label: 'Pending Approvals', value: data.pendingApprovals },
          { label: 'Pending Check-ins', value: data.pendingCheckins },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="pt-6">
              <p className="text-sm text-slate-500">{s.label}</p>
              <p className="text-3xl font-bold text-blue-700 mt-1">{s.value}</p>
              {s.label === 'Goal Completion' && <Progress value={data.goalCompletionPercent} className="mt-3" />}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Quarterly Trends</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={data.quarterlyTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="onTrack" fill="#3b82f6" name="On Track" />
                <Bar dataKey="completed" fill="#16a34a" name="Completed" />
                <Bar dataKey="notStarted" fill="#94a3b8" name="Not Started" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Status Distribution</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                  {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader><CardTitle>Team Performance</CardTitle></CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={data.teamPerformance}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="employeeName" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="completionRate" stroke="#1e40af" name="Completion %" strokeWidth={2} />
              <Line type="monotone" dataKey="completedCheckins" stroke="#16a34a" name="Check-ins" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader><CardTitle>Department Heatmap</CardTitle></CardHeader>
        <CardContent>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.heatmap.map((h, i) => (
              <div
                key={i}
                className="p-4 rounded-xl border text-center transition-transform hover:scale-105"
                style={{ backgroundColor: `rgba(30, 64, 175, ${Math.min(h.value / 100, 0.3) + 0.05})` }}
              >
                <p className="text-xs text-slate-600">{h.department}</p>
                <p className="font-semibold text-blue-900">{h.metric}</p>
                <p className="text-2xl font-bold text-blue-700">{h.value}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


