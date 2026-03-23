'use client'

import { create } from 'zustand'
import { ProductType, Size, Color, OrderType, EmployeeRole, Status, Unit } from '@/lib/types'

interface SettingsState {
  // Configuration
  productTypes: ProductType[]
  sizes: Size[]
  colors: Color[]
  orderTypes: OrderType[]
  employeeRoles: EmployeeRole[]
  statusFlow: Status[]
  units: Unit[]

  // Theme & Language
  theme: 'light' | 'dark'
  language: 'en' | 'uz'

  // Actions
  updateProductTypes: (types: ProductType[]) => void
  updateSizes: (sizes: Size[]) => void
  updateColors: (colors: Color[]) => void
  updateOrderTypes: (types: OrderType[]) => void
  updateEmployeeRoles: (roles: EmployeeRole[]) => void
  updateStatusFlow: (statuses: Status[]) => void
  updateUnits: (units: Unit[]) => void
  setTheme: (theme: 'light' | 'dark') => void
  setLanguage: (language: 'en' | 'uz') => void
  toggleTheme: () => void
}

const defaultProductTypes: ProductType[] = [
  { id: '1', name: 'T-Shirt', code: 'TS' },
  { id: '2', name: 'Shirt', code: 'SH' },
  { id: '3', name: 'Pants', code: 'PT' },
  { id: '4', name: 'Jacket', code: 'JK' },
]

const defaultSizes: Size[] = [
  { id: '1', name: 'XS', code: 'XS' },
  { id: '2', name: 'S', code: 'S' },
  { id: '3', name: 'M', code: 'M' },
  { id: '4', name: 'L', code: 'L' },
  { id: '5', name: 'XL', code: 'XL' },
]

const defaultColors: Color[] = [
  { id: '1', name: 'White', code: 'WH', hex: '#FFFFFF' },
  { id: '2', name: 'Black', code: 'BK', hex: '#000000' },
  { id: '3', name: 'Red', code: 'RD', hex: '#EF4444' },
  { id: '4', name: 'Blue', code: 'BL', hex: '#3B82F6' },
  { id: '5', name: 'Navy', code: 'NV', hex: '#001F3F' },
  { id: '6', name: 'Gray', code: 'GY', hex: '#6B7280' },
]

const defaultOrderTypes: OrderType[] = [
  { id: '1', name: 'Regular Order', code: 'RO' },
  { id: '2', name: 'Rush Order', code: 'RU' },
  { id: '3', name: 'Sample', code: 'SP' },
]

const defaultEmployeeRoles: EmployeeRole[] = [
  { id: '1', name: 'Cutter', description: 'Cuts fabric', permissions: ['cutting'] },
  { id: '2', name: 'Sewer', description: 'Sews garments', permissions: ['sewing'] },
  { id: '3', name: 'QC Inspector', description: 'Quality control', permissions: ['qc'] },
  { id: '4', name: 'Packager', description: 'Packages items', permissions: ['packing'] },
  { id: '5', name: 'Manager', description: 'Manages operations', permissions: ['all'] },
]

const defaultStatusFlow: Status[] = [
  { id: '1', name: 'New', code: 'NEW', color: '#10B981', stage: 'pending' },
  { id: '2', name: 'Ready to Cut', code: 'RTC', color: '#F59E0B', stage: 'cutting' },
  { id: '3', name: 'Cutting', code: 'CUT', color: '#3B82F6', stage: 'cutting' },
  { id: '4', name: 'Ready to Sew', code: 'RTS', color: '#8B5CF6', stage: 'sewing' },
  { id: '5', name: 'Sewing', code: 'SEW', color: '#EC4899', stage: 'sewing' },
  { id: '6', name: 'Ready for QC', code: 'RQC', color: '#F97316', stage: 'qc' },
  { id: '7', name: 'QC Review', code: 'QCR', color: '#06B6D4', stage: 'qc' },
  { id: '8', name: 'Approved', code: 'APR', color: '#6366F1', stage: 'packing' },
  { id: '9', name: 'Packing', code: 'PKG', color: '#14B8A6', stage: 'packing' },
  { id: '10', name: 'Packed', code: 'PKD', color: '#8B5CF6', stage: 'delivery' },
  { id: '11', name: 'Delivered', code: 'DEL', color: '#10B981', stage: 'completed' },
]

const defaultUnits: Unit[] = [
  { id: '1', name: 'Piece', code: 'PC' },
  { id: '2', name: 'Meter', code: 'M' },
  { id: '3', name: 'Kilogram', code: 'KG' },
  { id: '4', name: 'Box', code: 'BX' },
]

export const useSettings = create<SettingsState>((set) => {
  // Load from localStorage if available
  const savedTheme =
    typeof window !== 'undefined'
      ? (localStorage.getItem('textile-theme') as 'light' | 'dark') || 'dark'
      : 'dark'

  return {
    // Initial state
    productTypes: defaultProductTypes,
    sizes: defaultSizes,
    colors: defaultColors,
    orderTypes: defaultOrderTypes,
    employeeRoles: defaultEmployeeRoles,
    statusFlow: defaultStatusFlow,
    units: defaultUnits,
    theme: savedTheme,
    language: 'en',

    // Actions
    updateProductTypes: (types) => set({ productTypes: types }),
    updateSizes: (sizes) => set({ sizes }),
    updateColors: (colors) => set({ colors }),
    updateOrderTypes: (types) => set({ orderTypes: types }),
    updateEmployeeRoles: (roles) => set({ employeeRoles: roles }),
    updateStatusFlow: (statuses) => set({ statusFlow: statuses }),
    updateUnits: (units) => set({ units }),
    setTheme: (theme) => {
      if (typeof window !== 'undefined') {
        localStorage.setItem('textile-theme', theme)
      }
      set({ theme })
    },
    setLanguage: (language) => set({ language }),
    toggleTheme: () =>
      set((state) => {
        const newTheme = state.theme === 'dark' ? 'light' : 'dark'
        if (typeof window !== 'undefined') {
          localStorage.setItem('textile-theme', newTheme)
        }
        return { theme: newTheme }
      }),
  }
})
