import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '@/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Target, LogOut, LayoutDashboard, Users, BarChart3, ClipboardList, Unlock } from 'lucide-react'
import { cn } from '@/lib/utils'

export function AppLayout() {
  const { user, logout } = useAuth()
  const location = useLocation()

  const employeeNav = [
    { to: '/employee', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/employee/goals', label: 'My Goals', icon: Target },
    { to: '/employee/checkins', label: 'Check-ins', icon: ClipboardList },
  ]

  const managerNav = [
    { to: '/manager', label: 'Team Dashboard', icon: Users },
    { to: '/manager/approvals', label: 'Approvals', icon: ClipboardList },
    { to: '/manager/checkins', label: 'Check-in Review', icon: BarChart3 },
  ]

  const adminNav = [
    { to: '/admin', label: 'Analytics', icon: BarChart3 },
    { to: '/admin/unlock', label: 'Unlock Goals', icon: Unlock },
    { to: '/admin/tracking', label: 'Completion Tracking', icon: ClipboardList },
  ]

  const nav = user?.role === 'EMPLOYEE' ? employeeNav : user?.role === 'MANAGER' ? managerNav : adminNav

  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-gradient-to-b from-blue-900 to-blue-800 text-white flex flex-col shadow-xl">
        <div className="p-6 border-b border-blue-700/50">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-white/20 flex items-center justify-center">
              <Target className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-bold text-lg">GoalPortal</h1>
              <p className="text-xs text-blue-200">Atomberg Goals</p>
            </div>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {nav.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className={cn(
                'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-colors',
                location.pathname === to
                  ? 'bg-white/20 text-white font-medium'
                  : 'text-blue-100 hover:bg-white/10'
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-blue-700/50">
          <p className="text-sm font-medium truncate">{user?.name}</p>
          <p className="text-xs text-blue-200 mb-3">{user?.role}</p>
          <Button variant="secondary" size="sm" className="w-full" onClick={logout}>
            <LogOut className="h-4 w-4" /> Logout
          </Button>
        </div>
      </aside>
      <main className="flex-1 overflow-auto">
        <header className="bg-white/80 backdrop-blur border-b border-slate-200 px-8 py-4 sticky top-0 z-10">
          <h2 className="text-xl font-semibold text-slate-800">
            {nav.find((n) => location.pathname === n.to)?.label || 'Dashboard'}
          </h2>
        </header>
        <div className="p-8">
          <Outlet />
        </div>
      </main>
    </div>
  )
}



