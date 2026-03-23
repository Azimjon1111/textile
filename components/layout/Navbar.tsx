'use client'

import { Bell, Moon, Sun } from 'lucide-react'
import { useAuth } from '@/store/authStore'
import { useSettings } from '@/store/settingsStore'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function Navbar() {
  const { user } = useAuth()
  const { theme, toggleTheme } = useSettings()
  const { setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('textile-theme') || 'dark'
      setTheme(savedTheme)
    }
  }, [setTheme])

  const handleThemeToggle = () => {
    toggleTheme()
    const newTheme = theme === 'dark' ? 'light' : 'dark'
    setTheme(newTheme)
  }

  if (!mounted) return null

  return (
    <header className="fixed top-0 left-64 right-0 h-16 border-b border-border bg-card flex items-center justify-between px-6 z-40">
      <div className="flex-1" />

      <div className="flex items-center gap-4">
        <button className="relative p-2 hover:bg-muted rounded-lg transition-colors">
          <Bell className="w-5 h-5 text-foreground" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
        </button>

        <button
          onClick={handleThemeToggle}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-foreground" />
          ) : (
            <Moon className="w-5 h-5 text-foreground" />
          )}
        </button>

        <div className="flex items-center gap-3 pl-4 border-l border-border">
          <div className="text-right">
            <p className="font-medium text-sm text-foreground">{user?.name || 'User'}</p>
            <p className="text-xs text-muted-foreground">{user?.role || 'Role'}</p>
          </div>
          <img
            src={user?.avatar || 'https://api.dicebear.com/7.x/avataaars/svg?seed=default'}
            alt={user?.name || 'User'}
            className="w-8 h-8 rounded-full"
          />
        </div>
      </div>
    </header>
  )
}
