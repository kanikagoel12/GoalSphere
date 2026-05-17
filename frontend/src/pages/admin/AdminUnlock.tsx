import { useEffect, useState } from 'react'
import { useAuth } from '@/context/AuthContext'
import { goalApi } from '@/api/services'
import type { Goal } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { StatusBadge } from '@/components/ui/badge'
import { Unlock } from 'lucide-react'

export function AdminUnlock() {
  const { user } = useAuth()
  const [goals, setGoals] = useState<Goal[]>([])

  const load = () => goalApi.getAll().then((g) => setGoals(g.filter((x) => x.locked || x.submitted)))

  useEffect(() => { load() }, [])

  const unlock = async (id: number) => {
    if (!user) return
    await goalApi.unlock(id, user.id)
    load()
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <p className="text-sm text-slate-500">Unlock locked goals to allow employees to edit and resubmit.</p>
      {goals.length === 0 ? (
        <Card><CardContent className="py-8 text-center text-slate-500">No locked goals</CardContent></Card>
      ) : goals.map((g) => (
        <Card key={g.id}>
          <CardContent className="pt-6 flex justify-between items-center">
            <div>
              <p className="font-semibold">{g.title}</p>
              <p className="text-sm text-slate-500">{g.employeeName} · {g.thrustArea}</p>
            </div>
            <div className="flex items-center gap-3">
              <StatusBadge status={g.status} />
              {g.locked && <span className="text-xs text-amber-600">Locked</span>}
              <Button variant="secondary" size="sm" onClick={() => unlock(g.id)}>
                <Unlock className="h-4 w-4" /> Unlock
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}


