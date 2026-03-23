'use client'

import { Truck } from 'lucide-react'
import { uz } from '@/lib/translations'

export default function PackagingPage() {
  const items = [
    { id: 1, order: 'ORD-2024-001', quantity: 500, destination: 'Uzum.uz', status: 'Qadoqlanishga Tayyor' },
    { id: 2, order: 'ORD-2024-003', quantity: 300, destination: 'Wildberries', status: 'Qadoqlangan' },
    { id: 3, order: 'ORD-2024-004', quantity: 50, destination: 'Bevosita', status: 'Yuborilgan' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{uz.packagingTitle}</h1>
        <p className="text-muted-foreground mt-1">{uz.packagingSubtitle}</p>
      </div>

      <div className="space-y-3">
        {items.map(item => (
          <div key={item.id} className="bg-card rounded-lg border border-border p-4 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <Truck className="w-5 h-5 text-blue-500" />
                  <h3 className="font-semibold text-foreground">{item.order}</h3>
                </div>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-muted-foreground">Quantity:</span>
                    <p className="font-medium text-foreground">{item.quantity} units</p>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Destination:</span>
                    <p className="font-medium text-foreground">{item.destination}</p>
                  </div>
                </div>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-semibold ${
                  item.status === 'Ready for Packing'
                    ? 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300'
                    : item.status === 'Packed'
                    ? 'bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300'
                    : 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                }`}
              >
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
