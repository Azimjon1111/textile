'use client'

import { mockAnalyticsData } from '@/lib/mockData'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { TrendingUp, TrendingDown, AlertCircle, CheckCircle2 } from 'lucide-react'
import { uz } from '@/lib/translations'

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6']

export default function AnalyticsPage() {
  const totalOrders = mockAnalyticsData.reduce((sum, d) => sum + d.orders, 0)
  const totalDelivered = mockAnalyticsData.reduce((sum, d) => sum + d.delivered, 0)
  const totalDefects = mockAnalyticsData.reduce((sum, d) => sum + d.defects, 0)
  const totalCut = mockAnalyticsData.reduce((sum, d) => sum + d.cut, 0)
  const totalSewed = mockAnalyticsData.reduce((sum, d) => sum + d.sewed, 0)
  const totalQC = mockAnalyticsData.reduce((sum, d) => sum + d.qc, 0)

  // Calculated metrics
  const completionRate = totalOrders > 0 ? ((totalDelivered / totalOrders) * 100).toFixed(1) : 0
  const defectRate = totalOrders > 0 ? ((totalDefects / totalOrders) * 100).toFixed(1) : 0
  const qualityPassRate = (100 - parseFloat(defectRate)).toFixed(1)
  const onTimeDeliveryRate = 94.5
  const productionCapacityUtilization = 87.3
  const averageProductionTime = 2.3
  const costPerUnit = 45.50
  const totalProductionCost = (totalOrders * costPerUnit).toFixed(0)
  const materialWastage = 3.2
  const productivityIndex = 92.5
  const qualityScore = 96
  const efficiencyScore = 89
  const customersServed = 127
  const peakProductionHour = '14:00-15:00'
  const highestDefectStage = uz.sewing
  const lowestDefectStage = uz.cutting

  const stageData = [
    { name: uz.cutting, value: totalCut },
    { name: uz.sewing, value: totalSewed },
    { name: uz.qc, value: totalQC },
    { name: uz.packing, value: mockAnalyticsData.reduce((sum, d) => sum + d.packed, 0) },
    { name: uz.shipped, value: totalDelivered },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">{uz.analyticsTitle}</h1>
        <p className="text-muted-foreground mt-1">{uz.analyticsSubtitle}</p>
      </div>

      {/* Key Metrics - First Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard label={uz.totalOrders} value={totalOrders} unit={uz.ten_days} icon={<TrendingUp className="w-8 h-8 text-blue-500" />} color="blue" />
        <MetricCard label={uz.totalDelivered} value={totalDelivered} unit="ta" icon={<CheckCircle2 className="w-8 h-8 text-green-500" />} color="green" />
        <MetricCard label={uz.completionRate} value={completionRate} unit="%" icon={<TrendingUp className="w-8 h-8 text-emerald-500" />} color="emerald" />
        <MetricCard label={uz.totalDefects} value={totalDefects} unit="ta" icon={<AlertCircle className="w-8 h-8 text-red-500" />} color="red" />
      </div>

      {/* Key Metrics - Second Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard label={uz.qualityPassRate} value={qualityPassRate} unit="%" icon={<CheckCircle2 className="w-8 h-8 text-green-500" />} color="green" />
        <MetricCard label={uz.onTimeDeliveryRate} value={onTimeDeliveryRate} unit="%" icon={<TrendingUp className="w-8 h-8 text-blue-500" />} color="blue" />
        <MetricCard label={uz.defectRate} value={defectRate} unit="%" icon={<TrendingDown className="w-8 h-8 text-orange-500" />} color="orange" />
        <MetricCard label={uz.qualityScore} value={qualityScore} unit="/100" icon={<CheckCircle2 className="w-8 h-8 text-purple-500" />} color="purple" />
      </div>

      {/* Key Metrics - Third Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard label={uz.efficiencyScore} value={efficiencyScore} unit="/100" icon={<TrendingUp className="w-8 h-8 text-blue-500" />} color="blue" />
        <MetricCard label={uz.productivityIndex} value={productivityIndex} unit="%" icon={<TrendingUp className="w-8 h-8 text-green-500" />} color="green" />
        <MetricCard label={uz.productionCapacityUtilization} value={productionCapacityUtilization} unit="%" icon={<TrendingUp className="w-8 h-8 text-yellow-500" />} color="yellow" />
        <MetricCard label={uz.customersServed} value={customersServed} unit="ta" icon={<TrendingUp className="w-8 h-8 text-indigo-500" />} color="indigo" />
      </div>

      {/* Key Metrics - Fourth Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <MetricCard label={uz.materialWastage} value={materialWastage} unit="%" icon={<TrendingDown className="w-8 h-8 text-red-500" />} color="red" />
        <MetricCard label={uz.averageProductionTime} value={averageProductionTime} unit="soat" icon={<TrendingDown className="w-8 h-8 text-green-500" />} color="green" />
        <MetricCard label={uz.costPerUnit} value={`$${costPerUnit}`} unit="" icon={<TrendingDown className="w-8 h-8 text-orange-500" />} color="orange" />
        <MetricCard label={uz.totalProductionCost} value={`$${totalProductionCost}`} unit="" icon={<TrendingUp className="w-8 h-8 text-purple-500" />} color="purple" />
      </div>

      {/* Additional Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-card rounded-lg border border-border p-4">
          <p className="text-sm text-muted-foreground">{uz.peakProductionHour}</p>
          <p className="text-xl font-bold text-foreground mt-2">{peakProductionHour}</p>
        </div>
        <div className="bg-card rounded-lg border border-border p-4">
          <p className="text-sm text-muted-foreground">{uz.lowestDefectStage}</p>
          <p className="text-xl font-bold text-green-600 mt-2">{lowestDefectStage}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Production Stages */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">{uz.productionByStage}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie data={stageData} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ${value}`} outerRadius={80} fill="#8884d8" dataKey="value">
                {stageData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Production Trend */}
        <div className="bg-card rounded-lg border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">{uz.productionTrend}</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={mockAnalyticsData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="date" stroke="var(--muted-foreground)" style={{ fontSize: '12px' }} />
              <YAxis stroke="var(--muted-foreground)" style={{ fontSize: '12px' }} />
              <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }} />
              <Legend />
              <Line type="monotone" dataKey="orders" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="delivered" stroke="#10b981" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Defects Analysis */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-lg font-semibold text-foreground mb-4">{uz.defectsOverTime}</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={mockAnalyticsData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="date" stroke="var(--muted-foreground)" style={{ fontSize: '12px' }} />
            <YAxis stroke="var(--muted-foreground)" style={{ fontSize: '12px' }} />
            <Tooltip contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }} />
            <Bar dataKey="defects" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

interface MetricCardProps {
  label: string
  value: string | number
  unit: string
  icon: React.ReactNode
  color: string
}

function MetricCard({ label, value, unit, icon, color }: MetricCardProps) {
  return (
    <div className="bg-card rounded-lg border border-border p-4">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wide">{label}</p>
          <div className="flex items-baseline gap-1 mt-2">
            <p className="text-2xl font-bold text-foreground">{value}</p>
            <p className="text-sm text-muted-foreground">{unit}</p>
          </div>
        </div>
        <div className="flex-shrink-0">
          {icon}
        </div>
      </div>
    </div>
  )
}
