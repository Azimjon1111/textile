'use client'

import { useState } from 'react'
import { mockWarehouseItems } from '@/lib/mockData'
import { WarehouseItem } from '@/lib/types'
import { 
  Warehouse as WarehouseIcon, 
  AlertTriangle, 
  Plus, 
  Package, 
  TrendingUp, 
  TrendingDown,
  BarChart3,
  Boxes,
  ArrowUpRight,
  ArrowDownRight,
  Edit,
  Trash2,
  X,
  Check,
  Search,
  Filter
} from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

// Uzbek translations for warehouse
const uzWarehouse = {
  title: 'Ombor Boshqaruvi',
  subtitle: 'Materiallar va zaxiralarni kuzatish va boshqarish',
  
  // Stats
  totalItems: 'Jami Mahsulotlar',
  totalValue: 'Umumiy Qiymat',
  lowStockItems: 'Kam Zaxira',
  normalStock: 'Normal Zaxira',
  
  // Table headers
  itemName: 'Mahsulot Nomi',
  code: 'Kod',
  quantity: 'Miqdori',
  unit: 'Birlik',
  minStock: 'Min. Zaxira',
  maxCapacity: 'Maks. Sig\'im',
  remaining: 'Qolgan',
  needed: 'Kerak',
  location: 'Joylashuv',
  status: 'Holat',
  category: 'Kategoriya',
  lastRestocked: 'Oxirgi To\'ldirish',
  actions: 'Amallar',
  
  // Status
  lowStock: 'Kam Zaxira',
  criticalStock: 'Kritik Zaxira',
  normalStatus: 'Normal',
  fullStock: 'To\'liq',
  
  // Categories
  fabric: 'Mato',
  thread: 'Ip',
  buttons: 'Tugmalar',
  kant: 'Kant',
  other: 'Boshqa',
  all: 'Barchasi',
  
  // Actions
  addProduct: 'Yangi Mahsulot Qo\'shish',
  editProduct: 'Mahsulotni Tahrirlash',
  deleteProduct: 'Mahsulotni O\'chirish',
  restock: 'Zaxirani To\'ldirish',
  
  // Form
  productName: 'Mahsulot Nomi',
  productCode: 'Mahsulot Kodi',
  selectCategory: 'Kategoriyani Tanlang',
  enterQuantity: 'Miqdorni Kiriting',
  selectUnit: 'Birlikni Tanlang',
  minStockLevel: 'Minimal Zaxira Darajasi',
  maxCapacityLevel: 'Maksimal Sig\'im',
  locationCode: 'Joylashuv Kodi',
  save: 'Saqlash',
  cancel: 'Bekor Qilish',
  
  // Units
  meters: 'metr',
  spools: 'g\'altaklar',
  pieces: 'dona',
  kg: 'kg',
  rolls: 'rulon',
  
  // Statistics
  statistics: 'Statistika',
  overallStats: 'Umumiy Statistika',
  categoryStats: 'Kategoriya bo\'yicha',
  stockHealth: 'Zaxira Holati',
  capacityUsage: 'Sig\'im Foydalanish',
  stockPercentage: 'Zaxira Foizi',
  needToOrder: 'Buyurtma Kerak',
  
  // Messages
  noProducts: 'Mahsulotlar topilmadi',
  searchPlaceholder: 'Mahsulot qidirish...',
  filterByCategory: 'Kategoriya bo\'yicha filtrlash',
  
  // Detail stats
  currentStock: 'Hozirgi Zaxira',
  stockCapacity: 'Zaxira Sig\'imi',
  fillRate: 'To\'ldirish Darajasi',
  daysUntilEmpty: 'Bo\'shagunicha Kunlar',
  avgDailyUsage: 'Kunlik O\'rtacha Sarflanish',
  orderQuantity: 'Buyurtma Miqdori',
}

// Extended warehouse items with more data
const extendedWarehouseItems: (WarehouseItem & { 
  maxCapacity: number
  avgDailyUsage: number
  pricePerUnit: number
})[] = [
  {
    id: '1',
    name: 'Paxta Matosi',
    code: 'MTM-001',
    category: 'fabric',
    quantity: 2500,
    unit: 'metr',
    minStock: 500,
    maxCapacity: 5000,
    avgDailyUsage: 120,
    pricePerUnit: 15000,
    lastRestocked: '2024-03-10',
    location: 'A1-01',
  },
  {
    id: '2',
    name: 'Ipak Matosi',
    code: 'MTM-002',
    category: 'fabric',
    quantity: 800,
    unit: 'metr',
    minStock: 300,
    maxCapacity: 2000,
    avgDailyUsage: 45,
    pricePerUnit: 45000,
    lastRestocked: '2024-03-08',
    location: 'A1-02',
  },
  {
    id: '3',
    name: 'Poliester Ip',
    code: 'IP-001',
    category: 'thread',
    quantity: 15000,
    unit: 'g\'altak',
    minStock: 2000,
    maxCapacity: 25000,
    avgDailyUsage: 350,
    pricePerUnit: 2500,
    lastRestocked: '2024-03-08',
    location: 'B2-05',
  },
  {
    id: '4',
    name: 'Paxta Ip',
    code: 'IP-002',
    category: 'thread',
    quantity: 8000,
    unit: 'g\'altak',
    minStock: 1500,
    maxCapacity: 15000,
    avgDailyUsage: 200,
    pricePerUnit: 3000,
    lastRestocked: '2024-03-12',
    location: 'B2-06',
  },
  {
    id: '5',
    name: 'Plastik Tugmalar (Katta)',
    code: 'TGM-001',
    category: 'buttons',
    quantity: 50000,
    unit: 'dona',
    minStock: 10000,
    maxCapacity: 100000,
    avgDailyUsage: 1500,
    pricePerUnit: 150,
    lastRestocked: '2024-03-09',
    location: 'C1-12',
  },
  {
    id: '6',
    name: 'Metall Tugmalar',
    code: 'TGM-002',
    category: 'buttons',
    quantity: 8000,
    unit: 'dona',
    minStock: 5000,
    maxCapacity: 30000,
    avgDailyUsage: 400,
    pricePerUnit: 350,
    lastRestocked: '2024-03-11',
    location: 'C1-13',
  },
  {
    id: '7',
    name: 'Kant Lenta',
    code: 'KNT-001',
    category: 'kant',
    quantity: 800,
    unit: 'metr',
    minStock: 200,
    maxCapacity: 2000,
    avgDailyUsage: 35,
    pricePerUnit: 5000,
    lastRestocked: '2024-03-05',
    location: 'D1-03',
  },
  {
    id: '8',
    name: 'Elastik Lenta',
    code: 'KNT-002',
    category: 'kant',
    quantity: 150,
    unit: 'metr',
    minStock: 300,
    maxCapacity: 1500,
    avgDailyUsage: 25,
    pricePerUnit: 4000,
    lastRestocked: '2024-03-01',
    location: 'D1-04',
  },
  {
    id: '9',
    name: 'Zamok (Molniya)',
    code: 'BSH-001',
    category: 'other',
    quantity: 3500,
    unit: 'dona',
    minStock: 1000,
    maxCapacity: 8000,
    avgDailyUsage: 150,
    pricePerUnit: 2000,
    lastRestocked: '2024-03-07',
    location: 'E1-01',
  },
  {
    id: '10',
    name: 'Yorliqlar',
    code: 'BSH-002',
    category: 'other',
    quantity: 25000,
    unit: 'dona',
    minStock: 5000,
    maxCapacity: 50000,
    avgDailyUsage: 800,
    pricePerUnit: 100,
    lastRestocked: '2024-03-10',
    location: 'E1-02',
  },
]

export default function WarehousePage() {
  const [items, setItems] = useState(extendedWarehouseItems)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string>('all')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<typeof extendedWarehouseItems[0] | null>(null)
  const [newItem, setNewItem] = useState({
    name: '',
    code: '',
    category: 'fabric' as const,
    quantity: 0,
    unit: 'metr',
    minStock: 0,
    maxCapacity: 0,
    avgDailyUsage: 0,
    pricePerUnit: 0,
    location: '',
  })

  // Filter items
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.code.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter
    return matchesSearch && matchesCategory
  })

  // Calculate statistics
  const totalItems = items.length
  const totalValue = items.reduce((sum, item) => sum + (item.quantity * item.pricePerUnit), 0)
  const lowStockItems = items.filter(item => item.quantity < item.minStock).length
  const criticalStockItems = items.filter(item => item.quantity < item.minStock * 0.5).length
  const normalStockItems = items.filter(item => item.quantity >= item.minStock).length

  // Category statistics
  const categoryStats = {
    fabric: items.filter(i => i.category === 'fabric'),
    thread: items.filter(i => i.category === 'thread'),
    buttons: items.filter(i => i.category === 'buttons'),
    kant: items.filter(i => i.category === 'kant'),
    other: items.filter(i => i.category === 'other'),
  }

  const getCategoryName = (category: string) => {
    const names: Record<string, string> = {
      fabric: uzWarehouse.fabric,
      thread: uzWarehouse.thread,
      buttons: uzWarehouse.buttons,
      kant: uzWarehouse.kant,
      other: uzWarehouse.other,
    }
    return names[category] || category
  }

  const getStatusBadge = (item: typeof extendedWarehouseItems[0]) => {
    const percentage = (item.quantity / item.maxCapacity) * 100
    const isLow = item.quantity < item.minStock
    const isCritical = item.quantity < item.minStock * 0.5
    
    if (isCritical) {
      return (
        <Badge variant="destructive" className="gap-1">
          <AlertTriangle className="w-3 h-3" />
          {uzWarehouse.criticalStock}
        </Badge>
      )
    }
    if (isLow) {
      return (
        <Badge variant="secondary" className="bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300 gap-1">
          <AlertTriangle className="w-3 h-3" />
          {uzWarehouse.lowStock}
        </Badge>
      )
    }
    if (percentage >= 80) {
      return (
        <Badge variant="secondary" className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300">
          {uzWarehouse.fullStock}
        </Badge>
      )
    }
    return (
      <Badge variant="secondary" className="bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
        {uzWarehouse.normalStatus}
      </Badge>
    )
  }

  const handleAddItem = () => {
    const item = {
      ...newItem,
      id: (items.length + 1).toString(),
      lastRestocked: new Date().toISOString().split('T')[0],
    }
    setItems([...items, item])
    setIsAddDialogOpen(false)
    setNewItem({
      name: '',
      code: '',
      category: 'fabric',
      quantity: 0,
      unit: 'metr',
      minStock: 0,
      maxCapacity: 0,
      avgDailyUsage: 0,
      pricePerUnit: 0,
      location: '',
    })
  }

  const handleDeleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id))
  }

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('uz-UZ').format(num)
  }

  const formatCurrency = (num: number) => {
    return new Intl.NumberFormat('uz-UZ').format(num) + ' so\'m'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-foreground">{uzWarehouse.title}</h1>
          <p className="text-muted-foreground mt-1">{uzWarehouse.subtitle}</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              {uzWarehouse.addProduct}
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>{uzWarehouse.addProduct}</DialogTitle>
              <DialogDescription>
                Yangi mahsulot ma'lumotlarini kiriting
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="name">{uzWarehouse.productName}</Label>
                <Input
                  id="name"
                  value={newItem.name}
                  onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                  placeholder="Masalan: Paxta Matosi"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="code">{uzWarehouse.productCode}</Label>
                  <Input
                    id="code"
                    value={newItem.code}
                    onChange={(e) => setNewItem({ ...newItem, code: e.target.value })}
                    placeholder="MTM-003"
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="category">{uzWarehouse.category}</Label>
                  <Select
                    value={newItem.category}
                    onValueChange={(value: 'fabric' | 'thread' | 'buttons' | 'kant' | 'other') => 
                      setNewItem({ ...newItem, category: value })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fabric">{uzWarehouse.fabric}</SelectItem>
                      <SelectItem value="thread">{uzWarehouse.thread}</SelectItem>
                      <SelectItem value="buttons">{uzWarehouse.buttons}</SelectItem>
                      <SelectItem value="kant">{uzWarehouse.kant}</SelectItem>
                      <SelectItem value="other">{uzWarehouse.other}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="quantity">{uzWarehouse.quantity}</Label>
                  <Input
                    id="quantity"
                    type="number"
                    value={newItem.quantity}
                    onChange={(e) => setNewItem({ ...newItem, quantity: Number(e.target.value) })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="unit">{uzWarehouse.unit}</Label>
                  <Select
                    value={newItem.unit}
                    onValueChange={(value) => setNewItem({ ...newItem, unit: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="metr">{uzWarehouse.meters}</SelectItem>
                      <SelectItem value="g'altak">{uzWarehouse.spools}</SelectItem>
                      <SelectItem value="dona">{uzWarehouse.pieces}</SelectItem>
                      <SelectItem value="kg">{uzWarehouse.kg}</SelectItem>
                      <SelectItem value="rulon">{uzWarehouse.rolls}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="minStock">{uzWarehouse.minStockLevel}</Label>
                  <Input
                    id="minStock"
                    type="number"
                    value={newItem.minStock}
                    onChange={(e) => setNewItem({ ...newItem, minStock: Number(e.target.value) })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="maxCapacity">{uzWarehouse.maxCapacityLevel}</Label>
                  <Input
                    id="maxCapacity"
                    type="number"
                    value={newItem.maxCapacity}
                    onChange={(e) => setNewItem({ ...newItem, maxCapacity: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="avgDailyUsage">{uzWarehouse.avgDailyUsage}</Label>
                  <Input
                    id="avgDailyUsage"
                    type="number"
                    value={newItem.avgDailyUsage}
                    onChange={(e) => setNewItem({ ...newItem, avgDailyUsage: Number(e.target.value) })}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="pricePerUnit">Narx (birlik uchun)</Label>
                  <Input
                    id="pricePerUnit"
                    type="number"
                    value={newItem.pricePerUnit}
                    onChange={(e) => setNewItem({ ...newItem, pricePerUnit: Number(e.target.value) })}
                  />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="location">{uzWarehouse.locationCode}</Label>
                <Input
                  id="location"
                  value={newItem.location}
                  onChange={(e) => setNewItem({ ...newItem, location: e.target.value })}
                  placeholder="A1-01"
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                {uzWarehouse.cancel}
              </Button>
              <Button onClick={handleAddItem}>
                {uzWarehouse.save}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{uzWarehouse.totalItems}</p>
                <p className="text-2xl font-bold">{totalItems}</p>
                <p className="text-xs text-muted-foreground mt-1">mahsulot turi</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Boxes className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{uzWarehouse.totalValue}</p>
                <p className="text-2xl font-bold">{formatCurrency(totalValue)}</p>
                <p className="text-xs text-green-600 flex items-center gap-1 mt-1">
                  <ArrowUpRight className="w-3 h-3" />
                  +12% o'tgan oyga nisbatan
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{uzWarehouse.lowStockItems}</p>
                <p className="text-2xl font-bold text-amber-600">{lowStockItems}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {criticalStockItems > 0 && (
                    <span className="text-red-500">{criticalStockItems} ta kritik</span>
                  )}
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-amber-100 dark:bg-amber-950 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-amber-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">{uzWarehouse.normalStock}</p>
                <p className="text-2xl font-bold text-green-600">{normalStockItems}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  {Math.round((normalStockItems / totalItems) * 100)}% normal holatda
                </p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-950 flex items-center justify-center">
                <Check className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Category Statistics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            {uzWarehouse.categoryStats}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {Object.entries(categoryStats).map(([category, categoryItems]) => {
              const totalQty = categoryItems.reduce((sum, i) => sum + i.quantity, 0)
              const totalMax = categoryItems.reduce((sum, i) => sum + i.maxCapacity, 0)
              const percentage = totalMax > 0 ? (totalQty / totalMax) * 100 : 0
              const lowCount = categoryItems.filter(i => i.quantity < i.minStock).length
              const totalItemsValue = categoryItems.reduce((sum, i) => sum + (i.quantity * i.pricePerUnit), 0)
              
              return (
                <div key={category} className="p-4 rounded-lg border bg-card">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-semibold">{getCategoryName(category)}</span>
                    <Badge variant="outline">{categoryItems.length}</Badge>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{uzWarehouse.fillRate}</span>
                      <span className="font-medium">{Math.round(percentage)}%</span>
                    </div>
                    <Progress value={percentage} className="h-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>{formatCurrency(totalItemsValue)}</span>
                      {lowCount > 0 && (
                        <span className="text-amber-600">{lowCount} kam</span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Search and Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder={uzWarehouse.searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
          <SelectTrigger className="w-full md:w-48">
            <Filter className="w-4 h-4 mr-2" />
            <SelectValue placeholder={uzWarehouse.filterByCategory} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{uzWarehouse.all}</SelectItem>
            <SelectItem value="fabric">{uzWarehouse.fabric}</SelectItem>
            <SelectItem value="thread">{uzWarehouse.thread}</SelectItem>
            <SelectItem value="buttons">{uzWarehouse.buttons}</SelectItem>
            <SelectItem value="kant">{uzWarehouse.kant}</SelectItem>
            <SelectItem value="other">{uzWarehouse.other}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted border-b border-border">
                <tr>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.itemName}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.code}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.category}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.currentStock}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.stockCapacity}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.needed}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.daysUntilEmpty}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.location}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.status}</th>
                  <th className="text-left p-4 font-semibold text-foreground">{uzWarehouse.actions}</th>
                </tr>
              </thead>
              <tbody>
                {filteredItems.map(item => {
                  const stockPercentage = (item.quantity / item.maxCapacity) * 100
                  const isLow = item.quantity < item.minStock
                  const neededQty = isLow ? item.minStock - item.quantity : 0
                  const daysUntilEmpty = item.avgDailyUsage > 0 
                    ? Math.floor(item.quantity / item.avgDailyUsage) 
                    : 999
                  const orderQty = item.maxCapacity - item.quantity
                  
                  return (
                    <tr key={item.id} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="p-4">
                        <div>
                          <p className="font-medium text-foreground">{item.name}</p>
                          <p className="text-xs text-muted-foreground">{formatCurrency(item.pricePerUnit)}/{item.unit}</p>
                        </div>
                      </td>
                      <td className="p-4 text-sm font-mono text-muted-foreground">{item.code}</td>
                      <td className="p-4">
                        <Badge variant="outline">{getCategoryName(item.category)}</Badge>
                      </td>
                      <td className="p-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">{formatNumber(item.quantity)}</span>
                            <span className="text-xs text-muted-foreground">{item.unit}</span>
                          </div>
                          <Progress 
                            value={stockPercentage} 
                            className={`h-1.5 ${isLow ? '[&>div]:bg-amber-500' : ''}`}
                          />
                        </div>
                      </td>
                      <td className="p-4 text-sm text-muted-foreground">
                        <div className="space-y-0.5">
                          <p>Min: {formatNumber(item.minStock)}</p>
                          <p>Maks: {formatNumber(item.maxCapacity)}</p>
                        </div>
                      </td>
                      <td className="p-4">
                        {isLow ? (
                          <div className="text-amber-600">
                            <p className="font-semibold">{formatNumber(neededQty)} {item.unit}</p>
                            <p className="text-xs">minimal uchun kerak</p>
                          </div>
                        ) : (
                          <div className="text-green-600">
                            <p className="font-semibold">{formatNumber(orderQty)} {item.unit}</p>
                            <p className="text-xs">maksimal uchun joy</p>
                          </div>
                        )}
                      </td>
                      <td className="p-4">
                        <div className={`font-semibold ${daysUntilEmpty < 7 ? 'text-red-600' : daysUntilEmpty < 14 ? 'text-amber-600' : 'text-green-600'}`}>
                          {daysUntilEmpty === 999 ? '---' : `${daysUntilEmpty} kun`}
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {formatNumber(item.avgDailyUsage)} {item.unit}/kun
                        </p>
                      </td>
                      <td className="p-4 text-sm font-mono text-muted-foreground">{item.location}</td>
                      <td className="p-4">{getStatusBadge(item)}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <Edit className="w-4 h-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50"
                            onClick={() => handleDeleteItem(item.id)}
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Low Stock Alert */}
      {lowStockItems > 0 && (
        <Card className="border-amber-200 dark:border-amber-800 bg-amber-50/50 dark:bg-amber-950/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-700 dark:text-amber-400">
              <AlertTriangle className="w-5 h-5" />
              Buyurtma Kerak Bo'lgan Mahsulotlar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {items.filter(item => item.quantity < item.minStock).map(item => {
                const neededQty = item.minStock - item.quantity
                const orderQty = item.maxCapacity - item.quantity
                const orderCost = orderQty * item.pricePerUnit
                
                return (
                  <div key={item.id} className="p-4 rounded-lg border bg-background">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.code}</p>
                      </div>
                      {item.quantity < item.minStock * 0.5 && (
                        <Badge variant="destructive">Kritik</Badge>
                      )}
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Hozirgi:</span>
                        <span className="font-medium">{formatNumber(item.quantity)} {item.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Minimal uchun kerak:</span>
                        <span className="font-medium text-amber-600">{formatNumber(neededQty)} {item.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">To'liq to'ldirish:</span>
                        <span className="font-medium text-blue-600">{formatNumber(orderQty)} {item.unit}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t">
                        <span className="text-muted-foreground">Taxminiy xarajat:</span>
                        <span className="font-semibold">{formatCurrency(orderCost)}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-3" size="sm">
                      <Plus className="w-4 h-4 mr-2" />
                      Buyurtma Berish
                    </Button>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
