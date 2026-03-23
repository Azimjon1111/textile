// Application Constants

export const APP_NAME = 'Textile Pro'
export const APP_DESCRIPTION = 'Professional Textile Production Management System'

// Production Stages
export const PRODUCTION_STAGES = {
  CUTTING: 'cutting',
  SEWING: 'sewing',
  QC: 'qc',
} as const

// Order Status
export const ORDER_STATUS = {
  NEW: 'New',
  READY_TO_CUT: 'Ready to Cut',
  CUTTING: 'Cutting',
  READY_TO_SEW: 'Ready to Sew',
  SEWING: 'Sewing',
  READY_FOR_QC: 'Ready for QC',
  QC_REVIEW: 'QC Review',
  APPROVED: 'Approved',
  PACKING: 'Packing',
  PACKED: 'Packed',
  DELIVERED: 'Delivered',
} as const

// Employee Roles
export const EMPLOYEE_ROLES = {
  CUTTER: 'Cutter',
  SEWER: 'Sewer',
  QC_INSPECTOR: 'QC Inspector',
  PACKAGER: 'Packager',
  MANAGER: 'Manager',
} as const

// Warehouse Categories
export const WAREHOUSE_CATEGORIES = {
  FABRIC: 'fabric',
  THREAD: 'thread',
  BUTTONS: 'buttons',
  KANT: 'kant',
  OTHER: 'other',
} as const

// Theme Values
export const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
} as const

// Languages
export const LANGUAGES = {
  ENGLISH: 'en',
  UZBEK: 'uz',
} as const

// Pagination
export const DEFAULT_PAGE_SIZE = 20

// API Endpoints (for future backend integration)
export const API_ENDPOINTS = {
  ORDERS: '/api/orders',
  EMPLOYEES: '/api/employees',
  PRODUCTION: '/api/production',
  WAREHOUSE: '/api/warehouse',
  ANALYTICS: '/api/analytics',
  SETTINGS: '/api/settings',
} as const

// Colors
export const COLOR_MAP = {
  primary: '#3b82f6',
  success: '#10b981',
  warning: '#f59e0b',
  danger: '#ef4444',
  info: '#8b5cf6',
} as const

// Date Formats
export const DATE_FORMATS = {
  SHORT: 'yyyy-MM-dd',
  LONG: 'EEEE, MMMM d, yyyy',
  TIME: 'HH:mm:ss',
  DATETIME: 'yyyy-MM-dd HH:mm:ss',
} as const
