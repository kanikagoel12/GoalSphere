import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { goalApi, quarterlyApi } from '@/api/services'
import type { Goal, QuarterlyUpdate } from '@/types'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea, Label } from '@/components/ui/input'
import { StatusBadge } from '@/components/ui/badge'

export function ManagerCheckins() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [updates, setUpdates] = useState<QuarterlyUpdate[]>([])
  const [feedback, setFeedback] = useState<Record<number, string>>({})

  useEffect(() => {
    if (!user) return
    goalApi.getByManager(user.id).then(async (g) => {
      const approved = g.filter((x) => x.status === 'APPROVED')
      setGoals(approved)
      const all: QuarterlyUpdate[] = []
      for (const goal of approved) {
        const u = await quarterlyApi.getByGoal(goal.id)
        all.push(...u)
      }
      setUpdates(all)
    })
  }, [user])

  const submitFeedback = async (updateId: number) => {
    if (!user) return
    await quarterlyApi.addFeedback(updateId, user.id, feedback[updateId] || '')
    setFeedback((f) => ({ ...f, [updateId]: '' }))
    alert('Feedback saved')
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <p className="text-sm text-slate-500">Review quarterly check-ins and add feedback comments.</p>
      {updates.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-slate-500">No check-ins yet</CardContent></Card>
      ) : updates.map((u) => {
        const goal = goals.find((g) => g.id === u.goalId)
        return (
          <Card key={u.id}>
            <CardHeader>
              <CardTitle className="text-base flex justify-between">
                <span>{goal?.title} — Q{u.quarter}</span>
                <StatusBadge status={u.status} />
              </CardTitle>
              <p className="text-sm text-slate-500">{goal?.employeeName}</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div><span className="text-slate-500">Planned</span><p className="font-medium">{u.plannedValue || '—'}</p></div>
                <div><span className="text-slate-500">Actual</span><p className="font-medium">{u.actualValue || '—'}</p></div>
                <div><span className="text-slate-500">Achievement</span><p className="font-medium">{u.achievement || '—'}</p></div>
              </div>
              {u.managerFeedback && <p className="text-sm bg-blue-50 p-2 rounded">Previous: {u.managerFeedback}</p>}
              <div><Label>Manager Feedback</Label>
                <Textarea value={feedback[u.id] || ''} onChange={(e) => setFeedback({ ...feedback, [u.id]: e.target.value })} />
              </div>
              <Button size="sm" onClick={() => submitFeedback(u.id)}>Save Feedback</Button>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}


