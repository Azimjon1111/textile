'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { ChevronRight, Home } from 'lucide-react'

export function Breadcrumbs() {
  const pathname = usePathname()

  const segments = pathname.split('/').filter(Boolean)

  if (segments.length === 0) {
    return null
  }

  const breadcrumbs = [
    { label: 'Dashboard', href: '/dashboard' },
    ...segments.slice(1).map((segment, index) => ({
      label: segment.charAt(0).toUpperCase() + segment.slice(1).replace('-', ' '),
      href: '/' + segments.slice(0, index + 2).join('/'),
    })),
  ]

  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground px-6 py-3 bg-card border-b border-border">
      <Link href="/dashboard" className="hover:text-foreground transition-colors">
        <Home className="w-4 h-4" />
      </Link>
      {breadcrumbs.map((crumb, index) => (
        <div key={crumb.href} className="flex items-center gap-2">
          <ChevronRight className="w-4 h-4" />
          {index === breadcrumbs.length - 1 ? (
            <span className="text-foreground font-medium">{crumb.label}</span>
          ) : (
            <Link href={crumb.href} className="hover:text-foreground transition-colors">
              {crumb.label}
            </Link>
          )}
        </div>
      ))}
    </div>
  )
}
