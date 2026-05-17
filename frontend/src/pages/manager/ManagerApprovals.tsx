import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { goalApi, commentApi } from '@/api/services'
import type { Goal } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label, Textarea } from '@/components/ui/input'
import { StatusBadge } from '@/components/ui/badge'
import { Check, X } from 'lucide-react'

export function ManagerApprovals() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [edits, setEdits] = useState<Record<number, { target: string; weightage: number; comment: string }>>({})

  const load = () => {
    if (!user) return
    goalApi.getByManager(user.id).then((g) => {
      const pending = g.filter((x) => x.status === 'SUBMITTED')
      setGoals(pending)
      const map: Record<number, { target: string; weightage: number; comment: string }> = {}
      pending.forEach((goal) => { map[goal.id] = { target: goal.target, weightage: goal.weightage, comment: '' } })
      setEdits(map)
    })
  }

  useEffect(() => { load() }, [user])

  const approve = async (id: number, status: 'APPROVED' | 'REJECTED') => {
    if (!user) return
    const e = edits[id]
    await goalApi.approve(id, user.id, { status, comment: e.comment, target: e.target, weightage: e.weightage })
    if (e.comment) await commentApi.add(id, user.id, e.comment, 'APPROVAL')
    load()
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <p className="text-slate-500 text-sm">Review and approve employee-submitted goals. You can inline-edit target and weightage.</p>
      {goals.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-slate-500">No pending approvals</CardContent></Card>
      ) : goals.map((g) => (
        <Card key={g.id}>
          <CardContent className="pt-6 space-y-4">
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-semibold">{g.title}</h4>
                <p className="text-sm text-slate-500">{g.employeeName} · {g.thrustArea}</p>
                <p className="text-sm mt-1">{g.description}</p>
              </div>
              <StatusBadge status={g.status} />
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div><Label>Target</Label>
                <Input value={edits[g.id]?.target} onChange={(e) => setEdits({ ...edits, [g.id]: { ...edits[g.id], target: e.target.value } })} />
              </div>
              <div><Label>Weightage %</Label>
                <Input type="number" value={edits[g.id]?.weightage} onChange={(e) => setEdits({ ...edits, [g.id]: { ...edits[g.id], weightage: Number(e.target.value) } })} />
              </div>
              <div><Label>Comment</Label>
                <Textarea value={edits[g.id]?.comment} onChange={(e) => setEdits({ ...edits, [g.id]: { ...edits[g.id], comment: e.target.value } })} />
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="success" onClick={() => approve(g.id, 'APPROVED')}><Check className="h-4 w-4" /> Approve</Button>
              <Button variant="destructive" onClick={() => approve(g.id, 'REJECTED')}><X className="h-4 w-4" /> Reject</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}


