'use client'

import { Scissors } from 'lucide-react'
import { uz } from '@/lib/translations'

export default function ProductionPage() {
  const stages = [uz.cutting, uz.sewing, uz.qc]
  const tasks = [
    { id: 1, order: 'ORD-2024-001', quantity: 500, stage: uz.cutting, assignedTo: 'Ali Hassan', status: 'Jarayonda' },
    { id: 2, order: 'ORD-2024-002', quantity: 200, stage: uz.cutting, assignedTo: 'Omar Ibrahim', status: 'Kutayotgan' },
    { id: 3, order: 'ORD-2024-001', quantity: 500, stage: uz.sewing, assignedTo: 'Fatima Khan', status: 'Jarayonda' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{uz.productionTitle}</h1>
        <p className="text-muted-foreground mt-1">{uz.productionSubtitle}</p>
      </div>

      {/* Production Stages */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stages.map((stage, index) => (
          <div key={stage} className="bg-card rounded-lg border border-border p-4">
            <div className="flex items-center gap-2 mb-3">
              <Scissors className="w-5 h-5 text-blue-500" />
              <h3 className="font-semibold text-foreground">{stage}</h3>
            </div>
            <div className="space-y-2">
              {tasks
                .filter(t => t.stage === stage)
                .map(task => (
                  <div key={task.id} className="bg-muted rounded p-2 text-sm">
                    <p className="font-medium text-foreground">{task.order}</p>
                    <p className="text-muted-foreground">{uz.quantity}: {task.quantity}</p>
                    <p className="text-xs text-muted-foreground mt-1">{task.assignedTo}</p>
                  </div>
                ))}
            </div>
          </div>
        ))}
      </div>

      {/* Tasks List */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">{uz.productionTitle}</h2>
        <div className="space-y-2">
          {tasks.map(task => (
            <div key={task.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
              <div>
                <p className="font-medium text-foreground">{task.order}</p>
                <p className="text-sm text-muted-foreground">{task.stage} - {task.assignedTo}</p>
              </div>
              <span
                className={`px-2 py-1 rounded text-sm font-semibold ${
                  task.status === 'In Progress'
                    ? 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300'
                    : 'bg-gray-100 dark:bg-gray-950 text-gray-700 dark:text-gray-300'
                }`}
              >
                {task.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
