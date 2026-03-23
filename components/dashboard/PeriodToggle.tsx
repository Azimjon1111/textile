'use client'

import { useState } from 'react'

type Period = 'daily' | 'monthly' | 'yearly'

export function PeriodToggle() {
  const [period, setPeriod] = useState<Period>('daily')

  const periods: { label: string; value: Period }[] = [
    { label: 'Daily', value: 'daily' },
    { label: 'Monthly', value: 'monthly' },
    { label: 'Yearly', value: 'yearly' },
  ]

  return (
    <div className="flex gap-2">
      {periods.map(p => (
        <button
          key={p.value}
          onClick={() => setPeriod(p.value)}
          className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
            period === p.value
              ? 'bg-blue-600 text-white'
              : 'bg-muted text-foreground hover:bg-muted'
          }`}
        >
          {p.label}
        </button>
      ))}
    </div>
  )
}
