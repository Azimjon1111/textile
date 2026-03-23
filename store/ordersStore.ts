'use client'

import { create } from 'zustand'
import { Order } from '@/lib/types'

interface OrdersState {
  orders: Order[]
  addOrder: (order: Order) => void
  updateOrder: (id: string, order: Partial<Order>) => void
  deleteOrder: (id: string) => void
  getOrder: (id: string) => Order | undefined
}

export const useOrders = create<OrdersState>((set, get) => ({
  orders: [],

  addOrder: (order) =>
    set((state) => ({
      orders: [...state.orders, order],
    })),

  updateOrder: (id, updates) =>
    set((state) => ({
      orders: state.orders.map((order) =>
        order.id === id ? { ...order, ...updates } : order
      ),
    })),

  deleteOrder: (id) =>
    set((state) => ({
      orders: state.orders.filter((order) => order.id !== id),
    })),

  getOrder: (id) => get().orders.find((order) => order.id === id),
}))
