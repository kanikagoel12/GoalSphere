import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { goalApi, quarterlyApi } from '@/api/services'
import type { Goal, CheckinStatus } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label, Select, Textarea } from '@/components/ui/input'
import { StatusBadge } from '@/components/ui/badge'

const STATUSES: CheckinStatus[] = ['NOT_STARTED', 'ON_TRACK', 'COMPLETED']

export function EmployeeCheckins() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [quarter, setQuarter] = useState(1)
  const [selectedGoal, setSelectedGoal] = useState<Goal | null>(null)
  const [form, setForm] = useState({ achievement: '', plannedValue: '', actualValue: '', status: 'NOT_STARTED' as CheckinStatus })
  const [msg, setMsg] = useState('')
  const [error, setError] = useState('')

  useEffect(() => {
    if (!user) return
    goalApi.getByEmployee(user.id).then((g) => setGoals(g.filter((x) => x.status === 'APPROVED')))
  }, [user])

  const selectGoal = async (goal: Goal) => {
    setSelectedGoal(goal)
    const updates = await quarterlyApi.getByGoal(goal.id)
    const existing = updates.find((u) => u.quarter === quarter)
    setForm({
      achievement: existing?.achievement || '',
      plannedValue: existing?.plannedValue || '',
      actualValue: existing?.actualValue || '',
      status: existing?.status || 'NOT_STARTED',
    })
  }

  const save = async () => {
    if (!user || !selectedGoal) return
    setError('')
    try {
      await quarterlyApi.upsert(selectedGoal.id, user.id, { ...form, quarter })
      setMsg('Check-in saved!')
      const updated = await goalApi.getByEmployee(user.id)
      setGoals(updated.filter((x) => x.status === 'APPROVED'))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed')
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex gap-4 items-center">
        <Label>Quarter</Label>
        <Select value={quarter} onChange={(e) => setQuarter(Number(e.target.value))} className="w-32">
          {[1, 2, 3, 4].map((q) => <option key={q} value={q}>Q{q}</option>)}
        </Select>
      </div>

      {msg && <div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm">{msg}</div>}
      {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Approved Goals</CardTitle></CardHeader>
          <CardContent className="space-y-2">
            {goals.length === 0 ? <p className="text-sm text-slate-500">No approved goals for check-ins.</p> :
              goals.map((g) => (
                <button
                  key={g.id}
                  onClick={() => selectGoal(g)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${selectedGoal?.id === g.id ? 'border-blue-500 bg-blue-50' : 'border-slate-100 hover:bg-slate-50'}`}
                >
                  <p className="font-medium">{g.title}</p>
                  <p className="text-xs text-slate-500">{g.thrustArea}</p>
                </button>
              ))}
          </CardContent>
        </Card>

        {selectedGoal && (
          <Card>
            <CardHeader>
              <CardTitle>Q{quarter} Check-in: {selectedGoal.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div><Label>Achievement</Label><Textarea value={form.achievement} onChange={(e) => setForm({ ...form, achievement: e.target.value })} /></div>
              <div className="grid grid-cols-2 gap-4">
                <div><Label>Planned</Label><Input value={form.plannedValue} onChange={(e) => setForm({ ...form, plannedValue: e.target.value })} /></div>
                <div><Label>Actual</Label><Input value={form.actualValue} onChange={(e) => setForm({ ...form, actualValue: e.target.value })} /></div>
              </div>
              <div><Label>Status</Label>
                <Select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value as CheckinStatus })}>
                  {STATUSES.map((s) => <option key={s} value={s}>{s.replace('_', ' ')}</option>)}
                </Select>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={form.status} />
              </div>
              <Button onClick={save}>Save Check-in</Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

