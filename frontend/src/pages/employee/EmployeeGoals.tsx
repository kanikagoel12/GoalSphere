import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { goalApi } from '@/api/services'
import type { Goal, GoalFormData, UnitOfMeasurement } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input, Label, Select, Textarea } from '@/components/ui/input'
import { StatusBadge } from '@/components/ui/badge'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Plus, Pencil, Trash2, Send, Lock } from 'lucide-react'

const UNITS: UnitOfMeasurement[] = ['NUMERIC', 'PERCENTAGE', 'TIMELINE', 'ZERO_BASED']
const emptyForm: GoalFormData = {
  thrustArea: '', title: '', description: '', unitOfMeasurement: 'PERCENTAGE', target: '', weightage: 10,
}

export function EmployeeGoals() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])
  const [loading, setLoading] = useState(true)
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Goal | null>(null)
  const [form, setForm] = useState<GoalFormData>(emptyForm)
  const [error, setError] = useState('')
  const [msg, setMsg] = useState('')

  const load = () => {
    if (!user) return
    goalApi.getByEmployee(user.id).then(setGoals).finally(() => setLoading(false))
  }

  useEffect(() => { load() }, [user])

  const totalWeight = goals.filter((g) => g.status !== 'REJECTED').reduce((s, g) => s + g.weightage, 0)
  const isLocked = goals.some((g) => g.submitted && goals.every((g2) => !g2.submitted || g2.locked))
  const canEdit = !goals.some((g) => g.submitted)

  const openCreate = () => {
    setEditing(null)
    setForm(emptyForm)
    setError('')
    setModalOpen(true)
  }

  const openEdit = (goal: Goal) => {
    setEditing(goal)
    setForm({
      thrustArea: goal.thrustArea, title: goal.title, description: goal.description || '',
      unitOfMeasurement: goal.unitOfMeasurement, target: goal.target, weightage: goal.weightage,
    })
    setModalOpen(true)
  }

  const save = async () => {
    if (!user) return
    setError('')
    try {
      if (editing) {
        await goalApi.update(editing.id, user.id, form)
      } else {
        await goalApi.create(user.id, form)
      }
      setModalOpen(false)
      load()
      setMsg('Goal saved successfully')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to save')
    }
  }

  const remove = async (id: number) => {
    if (!user || !confirm('Delete this goal?')) return
    await goalApi.delete(id, user.id)
    load()
  }

  const submit = async () => {
    if (!user) return
    setError('')
    try {
      await goalApi.submit(user.id)
      setMsg('Goals submitted to manager!')
      load()
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Submit failed')
    }
  }

  if (loading) return <p className="text-slate-500">Loading...</p>

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold">My Goals</h3>
          <p className="text-sm text-slate-500">Total weightage: <strong>{totalWeight}%</strong> / 100% · Max 8 goals · Min 10% each</p>
        </div>
        <div className="flex gap-2">
          {canEdit && goals.length < 8 && (
            <Button onClick={openCreate}><Plus className="h-4 w-4" /> Add Goal</Button>
          )}
          {canEdit && totalWeight === 100 && goals.length > 0 && (
            <Button variant="success" onClick={submit}><Send className="h-4 w-4" /> Submit to Manager</Button>
          )}
        </div>
      </div>

      {msg && <div className="p-3 rounded-lg bg-green-50 text-green-700 text-sm">{msg}</div>}
      {error && <div className="p-3 rounded-lg bg-red-50 text-red-700 text-sm">{error}</div>}
      {isLocked && <div className="p-3 rounded-lg bg-amber-50 text-amber-700 text-sm flex items-center gap-2"><Lock className="h-4 w-4" /> Goals submitted — editing locked until manager approval or admin unlock.</div>}

      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-slate-500">
                  <th className="pb-3 pr-4">Thrust Area</th>
                  <th className="pb-3 pr-4">Title</th>
                  <th className="pb-3 pr-4">Target</th>
                  <th className="pb-3 pr-4">Unit</th>
                  <th className="pb-3 pr-4">Weight</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {goals.map((g) => (
                  <tr key={g.id} className="border-b border-slate-50 hover:bg-slate-50">
                    <td className="py-3 pr-4">{g.thrustArea}</td>
                    <td className="py-3 pr-4 font-medium">{g.title}</td>
                    <td className="py-3 pr-4">{g.target}</td>
                    <td className="py-3 pr-4">{g.unitOfMeasurement}</td>
                    <td className="py-3 pr-4">{g.weightage}%</td>
                    <td className="py-3 pr-4"><StatusBadge status={g.status} /></td>
                    <td className="py-3">
                      {canEdit && !g.submitted && (
                        <div className="flex gap-1">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(g)}><Pencil className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" onClick={() => remove(g.id)}><Trash2 className="h-4 w-4 text-red-500" /></Button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent title={editing ? 'Edit Goal' : 'Create Goal'} onClose={() => setModalOpen(false)}>
          <div className="space-y-4">
            <div><Label>Thrust Area</Label><Input value={form.thrustArea} onChange={(e) => setForm({ ...form, thrustArea: e.target.value })} /></div>
            <div><Label>Goal Title</Label><Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
            <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
            <div><Label>Unit of Measurement</Label>
              <Select value={form.unitOfMeasurement} onChange={(e) => setForm({ ...form, unitOfMeasurement: e.target.value as UnitOfMeasurement })}>
                {UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
              </Select>
            </div>
            <div><Label>Target</Label><Input value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} /></div>
            <div><Label>Weightage (%)</Label><Input type="number" min={10} max={100} value={form.weightage} onChange={(e) => setForm({ ...form, weightage: Number(e.target.value) })} /></div>
            {error && <p className="text-red-600 text-sm">{error}</p>}
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
              <Button onClick={save}>Save Goal</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

