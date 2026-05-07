import { Outlet, Link, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Activity,
  FileText,
  MessageSquare,
  MessageSquareWarning,
  LogOut,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'
import logo from '@/assets/logo.png'

const navItems = [
  { path: '/', label: 'Tableau de Bord', icon: LayoutDashboard },
  { path: '/usage', label: 'Suivi de Consommation', icon: Activity },
  { path: '/billing', label: 'Facturation & Paiements', icon: FileText },
  { path: '/submit-complaint', label: 'Soumettre une Réclamation', icon: MessageSquareWarning },
  { path: '/my-complaints', label: 'Mes Réclamations', icon: MessageSquare },
]

export function MainLayout() {
  const location = useLocation()
  const { user, handleLogout } = useAuth()

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'FC'

  return (
    <div className="flex h-screen bg-gray-50">

      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-slate-700 to-slate-600 text-white flex flex-col">

        {/* Logo */}
        <div className="p-6 border-b border-slate-500">
          <div className="flex flex-col items-center gap-2">
            <img src={logo} alt="FactureChain" className="w-20 h-20 object-contain" />
            <div className="text-center">
              <h1 className="font-bold text-lg">FactureChain</h1>
              <p className="text-xs text-slate-300">Portail ENEO</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-amber-500 text-white'
                    : 'text-slate-200 hover:bg-slate-500/50'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <span className="text-sm">{item.label}</span>
              </Link>
            )
          })}
        </nav>

        {/* User + Logout */}
        <div className="p-4 border-t border-slate-500">
          <div className="flex items-center gap-3 mb-3 px-2">
            <div className="w-9 h-9 rounded-full bg-slate-500 flex items-center justify-center shrink-0">
              <span className="text-sm font-semibold">{initials}</span>
            </div>
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{user?.name ?? 'Utilisateur'}</p>
              <p className="text-xs text-slate-300 truncate">{user?.email ?? ''}</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="ghost"
            className="w-full justify-start text-slate-200 hover:bg-slate-500/50 hover:text-white"
          >
            <LogOut className="w-5 h-5 mr-3" />
            Déconnexion
          </Button>
        </div>

      </aside>

      {/* Page content */}
      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>

    </div>
  )
}