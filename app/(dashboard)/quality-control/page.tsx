'use client'

import { CheckCircle, AlertCircle } from 'lucide-react'
import { uz } from '@/lib/translations'

export default function QualityControlPage() {
  const items = [
    { id: 1, order: 'ORD-2024-001', quantity: 500, status: 'Kutayotgan', issuesFound: 0 },
    { id: 2, order: 'ORD-2024-003', quantity: 300, status: 'Tasdiqlangan', issuesFound: 0 },
    { id: 3, order: 'ORD-2024-005', quantity: 150, status: 'Nuqsonlar Topildi', issuesFound: 3 },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{uz.qcTitle}</h1>
        <p className="text-muted-foreground mt-1">{uz.qcSubtitle}</p>
      </div>

      <div className="space-y-3">
        {items.map(item => (
          <div
            key={item.id}
            className="bg-card rounded-lg border border-border p-4 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  {item.status === 'Approved' ? (
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  ) : item.status === 'Issues Found' ? (
                    <AlertCircle className="w-5 h-5 text-red-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-orange-500" />
                  )}
                  <h3 className="font-semibold text-foreground">{item.order}</h3>
                </div>
                <p className="text-sm text-muted-foreground">Quantity: {item.quantity} units</p>
              </div>
              <div className="text-right">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    item.status === 'Approved'
                      ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                      : item.status === 'Issues Found'
                      ? 'bg-red-100 dark:bg-red-950 text-red-700 dark:text-red-300'
                      : 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300'
                  }`}
                >
                  {item.status}
                </span>
                {item.issuesFound > 0 && (
                  <p className="text-sm text-red-600 dark:text-red-400 mt-2">{item.issuesFound} issues</p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
