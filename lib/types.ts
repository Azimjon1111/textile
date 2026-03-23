// User & Auth
export interface User {
  id: string
  name: string
  email: string
  role: string
  avatar?: string
  joinDate: string
}

// Products & Configuration
export interface ProductType {
  id: string
  name: string
  code: string
}

export interface Size {
  id: string
  name: string
  code: string
}

export interface Color {
  id: string
  name: string
  code: string
  hex?: string
}

export interface OrderType {
  id: string
  name: string
  code: string
}

export interface EmployeeRole {
  id: string
  name: string
  description?: string
  permissions?: string[]
}

export interface Status {
  id: string
  name: string
  code: string
  color: string
  stage: 'pending' | 'cutting' | 'sewing' | 'qc' | 'packing' | 'delivery' | 'completed'
}

export interface Unit {
  id: string
  name: string
  code: string
}

// Orders
export interface Order {
  id: string
  orderNumber: string
  type: string
  quantity: number
  productType: string
  size: string
  color: string
  status: string
  createdAt: string
  dueDate: string
  customer?: string
  notes?: string
  timeline: OrderTimeline[]
  assignedWorkers?: Record<string, string> // stage -> workerId
}

export interface OrderTimeline {
  stage: string
  status: string
  startedAt?: string
  completedAt?: string
  worker?: string
}

// Production
export interface ProductionTask {
  id: string
  orderId: string
  stage: 'cutting' | 'sewing' | 'qc'
  status: 'pending' | 'in-progress' | 'completed'
  assignedTo?: string
  startedAt?: string
  completedAt?: string
  defects?: Defect[]
}

export interface Defect {
  id: string
  taskId: string
  description: string
  severity: 'low' | 'medium' | 'high'
  type: string
  discoveredAt: string
  resolvedAt?: string
}

// Employees
export interface Employee {
  id: string
  name: string
  email: string
  phone?: string
  role: string
  joinDate: string
  avatar?: string
  status: 'active' | 'inactive'
  tasksCompleted: number
  defectsFound: number
  rating: number
  performance?: EmployeePerformance
}

export interface EmployeePerformance {
  tasksThisMonth: number
  defectsThisMonth: number
  avgTimePerTask: number
  qualityScore: number
}

// Warehouse
export interface WarehouseItem {
  id: string
  name: string
  code: string
  category: 'fabric' | 'thread' | 'buttons' | 'kant' | 'other'
  quantity: number
  unit: string
  minStock: number
  lastRestocked: string
  location?: string
}

export interface StockHistory {
  id: string
  itemId: string
  type: 'in' | 'out'
  quantity: number
  date: string
  reference?: string
  notes?: string
}

// Analytics
export interface AnalyticsData {
  date: string
  orders: number
  cut: number
  sewed: number
  qc: number
  packed: number
  delivered: number
  defects: number
}

export interface ProductionMetrics {
  date: string
  stage: string
  completed: number
  inProgress: number
  pending: number
}

// Notifications
export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  message: string
  timestamp: string
  read: boolean
}
