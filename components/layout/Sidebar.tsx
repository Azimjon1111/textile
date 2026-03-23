'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Package,
  Users,
  LogOut,
  LayoutDashboard,
  Scissors,
  CheckSquare,
  Truck,
  Warehouse,
  TrendingUp,
} from 'lucide-react'
import { useAuth } from '@/store/authStore'

export function Sidebar() {
  const pathname = usePathname()
  const { logout } = useAuth()

  const navItems = [
    {
      label: 'Bosh Sahifa',
      href: '/',
      icon: LayoutDashboard,
    },
    {
      label: 'Buyurtmalar',
      href: '/orders',
      icon: Package,
    },
    {
      label: 'Ishlab Chiqarish',
      href: '/production',
      icon: Scissors,
    },
    {
      label: 'Sifat Nazorati',
      href: '/quality-control',
      icon: CheckSquare,
    },
    {
      label: 'Xodimlar',
      href: '/employees',
      icon: Users,
    },
    {
      label: 'Ombor',
      href: '/warehouse',
      icon: Warehouse,
    },
    {
      label: 'Tahlillar',
      href: '/analytics',
      icon: TrendingUp,
    },
    {
      label: 'Qadoqlash',
      href: '/packaging',
      icon: Truck,
    },
  ]

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 border-r border-sidebar-border bg-sidebar text-sidebar-foreground overflow-y-auto flex flex-col">
      <div className="p-6 border-b border-sidebar-border">
        <h1 className="text-xl font-bold text-sidebar-primary">Textile Pro</h1>
        <p className="text-xs text-muted-foreground mt-1">Ishlab Chiqarish Tizimi</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-sidebar-accent text-sidebar-primary'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.label}</span>
            </Link>
          )
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border">
        <button
          onClick={logout}
          className="flex items-center gap-2 w-full px-4 py-2 text-left text-sm font-medium text-red-500 hover:bg-muted rounded-md transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Chiqish
        </button>
      </div>
    </aside>
  )
}
