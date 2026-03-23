'use client'

import { useState } from 'react'
import { mockOrders } from '@/lib/mockData'
import { Package, Search, Plus, Clock, CheckCircle2, AlertCircle, Filter, Calendar, Scissors, Settings2 } from 'lucide-react'
import Link from 'next/link'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

// Uzbek status translations
const statusTranslations: Record<string, string> = {
  'Cutting': 'Kesish',
  'Sewing': 'Tikish',
  'QC Review': 'Sifat Tekshiruvi',
  'Delivered': 'Yetkazilgan',
  'Packing': 'Qadoqlash',
  'New': 'Yangi',
}

const typeTranslations: Record<string, string> = {
  'Regular Order': 'Oddiy Buyurtma',
  'Rush Order': 'Shoshilinch Buyurtma',
  'Sample': 'Namuna',
}

export default function OrdersPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string | null>(null)
  const [showAddDialog, setShowAddDialog] = useState(false)

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.productType.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer?.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = !statusFilter || order.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const statusOptions = ['Cutting', 'Sewing', 'QC Review', 'Delivered']

  const stats = {
    total: mockOrders.length,
    inProgress: mockOrders.filter(o => o.status !== 'Delivered').length,
    completed: mockOrders.filter(o => o.status === 'Delivered').length,
    cutting: mockOrders.filter(o => o.status === 'Cutting').length,
    sewing: mockOrders.filter(o => o.status === 'Sewing').length,
    qc: mockOrders.filter(o => o.status === 'QC Review').length,
  }

  // Calculate progress for each order
  const getOrderProgress = (status: string): number => {
    const stages = ['New', 'Cutting', 'Sewing', 'QC Review', 'Packing', 'Delivered']
    const currentIndex = stages.indexOf(status)
    return Math.round(((currentIndex + 1) / stages.length) * 100)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Buyurtmalar Boshqaruvi</h1>
          <p className="text-muted-foreground mt-1">Barcha ishlab chiqarish buyurtmalarini ko'ring va boshqaring</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              Yangi Buyurtma
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>Yangi Buyurtma Qo'shish</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Buyurtma Raqami</label>
                  <Input placeholder="ORD-2024-XXX" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Buyurtma Turi</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Turini tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="regular">Oddiy Buyurtma</SelectItem>
                      <SelectItem value="rush">Shoshilinch Buyurtma</SelectItem>
                      <SelectItem value="sample">Namuna</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Mahsulot Turi</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Mahsulotni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tshirt">Ko'ylak</SelectItem>
                      <SelectItem value="shirt">Futbolka</SelectItem>
                      <SelectItem value="pants">Shim</SelectItem>
                      <SelectItem value="jacket">Kurtka</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Miqdor</label>
                  <Input type="number" placeholder="500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Razmer</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Razmerni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="xs">XS</SelectItem>
                      <SelectItem value="s">S</SelectItem>
                      <SelectItem value="m">M</SelectItem>
                      <SelectItem value="l">L</SelectItem>
                      <SelectItem value="xl">XL</SelectItem>
                      <SelectItem value="xxl">XXL</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Rang</label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Rangni tanlang" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="black">Qora</SelectItem>
                      <SelectItem value="white">Oq</SelectItem>
                      <SelectItem value="blue">Ko'k</SelectItem>
                      <SelectItem value="red">Qizil</SelectItem>
                      <SelectItem value="green">Yashil</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Mijoz</label>
                <Input placeholder="Mijoz nomini kiriting" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Tugash Muddati</label>
                <Input type="date" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Izohlar</label>
                <Input placeholder="Qo'shimcha ma'lumotlar..." />
              </div>
              <Button className="w-full" onClick={() => setShowAddDialog(false)}>
                Buyurtmani Saqlash
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Jami</p>
                <p className="text-xl font-bold text-foreground">{stats.total}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-50 dark:bg-orange-950 text-orange-600">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Jarayonda</p>
                <p className="text-xl font-bold text-orange-600">{stats.inProgress}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-50 dark:bg-green-950 text-green-600">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tugallangan</p>
                <p className="text-xl font-bold text-green-600">{stats.completed}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600">
                <Scissors className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Kesishda</p>
                <p className="text-xl font-bold text-purple-600">{stats.cutting}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-cyan-50 dark:bg-cyan-950 text-cyan-600">
                <Settings2 className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Tikishda</p>
                <p className="text-xl font-bold text-cyan-600">{stats.sewing}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-amber-50 dark:bg-amber-950 text-amber-600">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Sifat Nazorati</p>
                <p className="text-xl font-bold text-amber-600">{stats.qc}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4 space-y-4">
          <div className="flex items-center gap-2 px-4 py-2 bg-muted rounded-lg">
            <Search className="w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Buyurtma raqami, mahsulot yoki mijoz bo'yicha qidiring..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="flex-1 bg-transparent outline-none text-foreground placeholder-muted-foreground"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Button
              variant={statusFilter === null ? 'default' : 'outline'}
              size="sm"
              onClick={() => setStatusFilter(null)}
            >
              Barchasi
            </Button>
            {statusOptions.map(status => (
              <Button
                key={status}
                variant={statusFilter === status ? 'default' : 'outline'}
                size="sm"
                onClick={() => setStatusFilter(status)}
              >
                {statusTranslations[status] || status}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Orders List */}
      <div className="grid gap-4">
        {filteredOrders.length > 0 ? (
          filteredOrders.map((order) => {
            const progress = getOrderProgress(order.status)
            return (
              <Link
                key={order.id}
                href={`/orders/${order.id}`}
                className="block"
              >
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                      {/* Order Info */}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Package className="w-5 h-5 text-primary" />
                          <h3 className="font-semibold text-foreground">{order.orderNumber}</h3>
                          <Badge variant="secondary" className="text-xs">
                            {typeTranslations[order.type] || order.type}
                          </Badge>
                          {order.type === 'Rush Order' && (
                            <Badge variant="destructive" className="text-xs">Shoshilinch</Badge>
                          )}
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-2 text-sm">
                          <div>
                            <span className="text-muted-foreground">Mahsulot:</span>
                            <p className="font-medium text-foreground">{order.productType}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Miqdor:</span>
                            <p className="font-medium text-foreground">{order.quantity} dona</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Razmer:</span>
                            <p className="font-medium text-foreground">{order.size}</p>
                          </div>
                          <div>
                            <span className="text-muted-foreground">Rang:</span>
                            <p className="font-medium text-foreground">{order.color}</p>
                          </div>
                        </div>
                        
                        {order.customer && (
                          <p className="text-xs text-muted-foreground mt-2">
                            Mijoz: {order.customer}
                          </p>
                        )}
                      </div>

                      {/* Status & Progress */}
                      <div className="lg:w-64 space-y-2">
                        <div className="flex items-center justify-between">
                          <Badge
                            className={`${
                              order.status === 'Delivered'
                                ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300'
                                : 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-300'
                            }`}
                          >
                            {order.status === 'Delivered' ? (
                              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
                            ) : (
                              <Clock className="w-3.5 h-3.5 mr-1" />
                            )}
                            {statusTranslations[order.status] || order.status}
                          </Badge>
                        </div>
                        
                        <div className="space-y-1">
                          <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">Jarayon</span>
                            <span className="font-medium">{progress}%</span>
                          </div>
                          <Progress value={progress} className="h-2" />
                        </div>
                        
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>Muddat: {order.dueDate}</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            )
          })
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">Shartlaringizga mos buyurtmalar topilmadi</p>
              <Button 
                variant="outline" 
                className="mt-4"
                onClick={() => {
                  setSearchTerm('')
                  setStatusFilter(null)
                }}
              >
                Filtrlarni Tozalash
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
