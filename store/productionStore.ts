'use client'

import { create } from 'zustand'
import { ProductionTask } from '@/lib/types'

interface ProductionState {
  tasks: ProductionTask[]
  addTask: (task: ProductionTask) => void
  updateTask: (id: string, task: Partial<ProductionTask>) => void
  deleteTask: (id: string) => void
  getTask: (id: string) => ProductionTask | undefined
  getTasksByStage: (stage: 'cutting' | 'sewing' | 'qc') => ProductionTask[]
}

export const useProduction = create<ProductionState>((set, get) => ({
  tasks: [],

  addTask: (task) =>
    set((state) => ({
      tasks: [...state.tasks, task],
    })),

  updateTask: (id, updates) =>
    set((state) => ({
      tasks: state.tasks.map((task) =>
        task.id === id ? { ...task, ...updates } : task
      ),
    })),

  deleteTask: (id) =>
    set((state) => ({
      tasks: state.tasks.filter((task) => task.id !== id),
    })),

  getTask: (id) => get().tasks.find((task) => task.id === id),

  getTasksByStage: (stage) => get().tasks.filter((task) => task.stage === stage),
}))
