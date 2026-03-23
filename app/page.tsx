'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Button } from '@/components/ui/button'
import {
  Package,
  Scissors,
  CheckCircle,
  AlertCircle,
  Truck,
  Users,
  TrendingUp,
  TrendingDown,
  Clock,
  Calendar,
  ArrowRight,
  Settings2,
  Warehouse,
} from 'lucide-react'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts'
import { mockOrders, mockAnalyticsData, mockEmployees, mockWarehouseItems } from '@/lib/mockData'
import Link from 'next/link'
import { Sidebar } from '@/components/layout/Sidebar'
import { Navbar } from '@/components/layout/Navbar'

// Status translations
const statusTranslations: Record<string, string> = {
  'Cutting': 'Kesish',
  'Sewing': 'Tikish',
  'QC Review': 'Sifat Tekshiruvi',
  'Delivered': 'Yetkazilgan',
  'Packing': 'Qadoqlash',
  'New': 'Yangi',
}

export default function Home() {
  const [currentDate, setCurrentDate] = useState<string>('')

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('uz-UZ', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    }))
  }, [])

  // Calculate stats from mock data
  const totalOrders = mockOrders.length
  const completedOrders = mockOrders.filter(o => o.status === 'Delivered').length
  const inProgressOrders = mockOrders.filter(o => !['Delivered'].includes(o.status)).length
  const cuttingOrders = mockOrders.filter(o => o.status === 'Cutting').length
  const sewingOrders = mockOrders.filter(o => o.status === 'Sewing').length
  const qcOrders = mockOrders.filter(o => o.status === 'QC Review').length

  const latestAnalytics = mockAnalyticsData[mockAnalyticsData.length - 1]
  const previousAnalytics = mockAnalyticsData[mockAnalyticsData.length - 2]
  
  // Calculate trends
  const ordersTrend = latestAnalytics && previousAnalytics 
    ? Math.round(((latestAnalytics.orders - previousAnalytics.orders) / previousAnalytics.orders) * 100)
    : 0

  const topEmployees = [...mockEmployees].sort((a, b) => b.rating - a.rating).slice(0, 5)
  
  // Low stock items
  const lowStockItems = mockWarehouseItems.filter(item => item.quantity <= item.minStock * 1.5)

  // Recent orders (last 5)
  const recentOrders = mockOrders.slice(0, 5)

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 ml-64">
        <Navbar />
        <main className="min-h-screen bg-background p-6">
          <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Bosh Sahifa</h1>
                <p className="text-muted-foreground mt-1">Bugungi ishlab chiqarish holatini kuzating</p>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span suppressHydrationWarning>{currentDate}</span>
              </div>
            </div>

            {/* Main Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Jami Buyurtmalar</p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-foreground">{totalOrders}</p>
                        {ordersTrend !== 0 && (
                          <span className={`flex items-center text-sm font-medium ${ordersTrend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {ordersTrend > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                            {Math.abs(ordersTrend)}%
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">O'tgan haftaga nisbatan</p>
                    </div>
                    <div className="p-3 rounded-lg bg-blue-50 dark:bg-blue-950 text-blue-600">
                      <Package className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Jarayondagi</p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-orange-600">{inProgressOrders}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{Math.round((inProgressOrders / totalOrders) * 100)}% jami buyurtmalardan</p>
                    </div>
                    <div className="p-3 rounded-lg bg-orange-50 dark:bg-orange-950 text-orange-600">
                      <Clock className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Tugallangan</p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-green-600">{completedOrders}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{Math.round((completedOrders / totalOrders) * 100)}% bajarildi</p>
                    </div>
                    <div className="p-3 rounded-lg bg-green-50 dark:bg-green-950 text-green-600">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground">Faol Xodimlar</p>
                      <div className="mt-2 flex items-baseline gap-2">
                        <p className="text-3xl font-bold text-foreground">{mockEmployees.filter(e => e.status === 'active').length}</p>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{mockEmployees.length} dan faol</p>
                    </div>
                    <div className="p-3 rounded-lg bg-purple-50 dark:bg-purple-950 text-purple-600">
                      <Users className="w-6 h-6" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Production Flow Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Card className="border-l-4 border-l-purple-500">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Scissors className="w-8 h-8 text-purple-500" />
                    <div>
                      <p className="text-2xl font-bold">{cuttingOrders}</p>
                      <p className="text-sm text-muted-foreground">Kesishda</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-cyan-500">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Settings2 className="w-8 h-8 text-cyan-500" />
                    <div>
                      <p className="text-2xl font-bold">{sewingOrders}</p>
                      <p className="text-sm text-muted-foreground">Tikishda</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-amber-500">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <AlertCircle className="w-8 h-8 text-amber-500" />
                    <div>
                      <p className="text-2xl font-bold">{qcOrders}</p>
                      <p className="text-sm text-muted-foreground">Sifat Nazorati</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="border-l-4 border-l-green-500">
                <CardContent className="p-4">
                  <div className="flex items-center gap-3">
                    <Truck className="w-8 h-8 text-green-500" />
                    <div>
                      <p className="text-2xl font-bold">{completedOrders}</p>
                      <p className="text-sm text-muted-foreground">Yetkazilgan</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Production Timeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Ishlab Chiqarish Tendensiyasi</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={mockAnalyticsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="date"
                        fontSize={12}
                        tickFormatter={(value) => value.split('-')[2]}
                      />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="cut" stroke="#8b5cf6" strokeWidth={2} name="Kesish" dot={false} />
                      <Line type="monotone" dataKey="sewed" stroke="#06b6d4" strokeWidth={2} name="Tikish" dot={false} />
                      <Line type="monotone" dataKey="qc" stroke="#f59e0b" strokeWidth={2} name="Sifat Nazorati" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Daily Orders */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Kunlik Buyurtmalar</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={mockAnalyticsData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis
                        dataKey="date"
                        fontSize={12}
                        tickFormatter={(value) => value.split('-')[2]}
                      />
                      <YAxis fontSize={12} />
                      <Tooltip />
                      <Legend />
                      <Bar dataKey="orders" fill="#3b82f6" name="Buyurtmalar" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="delivered" fill="#10b981" name="Yetkazilgan" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recent Orders */}
              <Card className="lg:col-span-2">
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Oxirgi Buyurtmalar</CardTitle>
                  <Link href="/orders">
                    <Button variant="ghost" size="sm" className="gap-1">
                      Barchasini ko'rish
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {recentOrders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                        <div className="flex items-center gap-3">
                          <div className="p-2 rounded-lg bg-primary/10">
                            <Package className="w-4 h-4 text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{order.orderNumber}</p>
                            <p className="text-sm text-muted-foreground">{order.productType} - {order.quantity} dona</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant="secondary"
                            className={`${
                              order.status === 'Delivered' 
                                ? 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400' 
                                : 'bg-orange-100 text-orange-700 dark:bg-orange-950 dark:text-orange-400'
                            }`}
                          >
                            {statusTranslations[order.status] || order.status}
                          </Badge>
                          <p className="text-xs text-muted-foreground mt-1">Muddat: {order.dueDate}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Top Employees */}
              <Card>
                <CardHeader className="flex flex-row items-center justify-between">
                  <CardTitle className="text-lg">Eng Yaxshi Xodimlar</CardTitle>
                  <Link href="/employees">
                    <Button variant="ghost" size="sm" className="gap-1">
                      Barchasi
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {topEmployees.map((emp, index) => (
                      <div key={emp.id} className="flex items-center gap-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          index === 0 ? 'bg-yellow-100 text-yellow-700' :
                          index === 1 ? 'bg-gray-100 text-gray-700' :
                          index === 2 ? 'bg-orange-100 text-orange-700' :
                          'bg-muted text-muted-foreground'
                        }`}>
                          {index + 1}
                        </span>
                        <img
                          src={emp.avatar}
                          alt={emp.name}
                          className="w-8 h-8 rounded-full"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-foreground text-sm truncate">{emp.name}</p>
                          <p className="text-xs text-muted-foreground">{emp.role}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="font-bold text-foreground">{emp.rating}</span>
                          <span className="text-yellow-400">*</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Low Stock Warning */}
            {lowStockItems.length > 0 && (
              <Card className="border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/30">
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Warehouse className="w-5 h-5 text-orange-600" />
                    <CardTitle className="text-lg text-orange-700 dark:text-orange-400">Kam Zaxira Ogohlantirishlari</CardTitle>
                  </div>
                  <Link href="/warehouse">
                    <Button variant="outline" size="sm" className="gap-1">
                      Omborga o'tish
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </Link>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {lowStockItems.map((item) => {
                      const percentage = Math.round((item.quantity / item.minStock) * 100)
                      const isLow = percentage <= 100
                      return (
                        <div key={item.id} className="bg-background rounded-lg p-3">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-sm">{item.name}</span>
                            <Badge variant={isLow ? 'destructive' : 'secondary'} className="text-xs">
                              {isLow ? 'Kam' : 'Ogohlantirish'}
                            </Badge>
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">{item.quantity} {item.unit}</span>
                              <span className="text-muted-foreground">Min: {item.minStock}</span>
                            </div>
                            <Progress value={Math.min(percentage, 100)} className="h-1.5" />
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
