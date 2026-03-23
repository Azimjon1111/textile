'use client'

import { mockOrders } from '@/lib/mockData'
import { Package, Calendar, User, MapPin, FileText, ChevronRight } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'

export default function OrderDetailPage() {
  const params = useParams()
  const router = useRouter()
  const orderId = params.id as string
  const order = mockOrders.find(o => o.id === orderId)

  if (!order) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground mb-4">Order not found</p>
        <button
          onClick={() => router.back()}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Go Back
        </button>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <button
          onClick={() => router.back()}
          className="text-blue-600 hover:text-blue-700 font-medium text-sm mb-4"
        >
          ← Back to Orders
        </button>
        <h1 className="text-3xl font-bold text-foreground">{order.orderNumber}</h1>
        <p className="text-muted-foreground mt-1">Order details and timeline</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Order Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="font-medium text-foreground mt-1">{order.orderNumber}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Type</p>
                <p className="font-medium text-foreground mt-1">{order.type}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Product</p>
                <p className="font-medium text-foreground mt-1">{order.productType}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Quantity</p>
                <p className="font-medium text-foreground mt-1">{order.quantity} units</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Size</p>
                <p className="font-medium text-foreground mt-1">{order.size}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Color</p>
                <p className="font-medium text-foreground mt-1">{order.color}</p>
              </div>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Production Timeline</h2>
            <div className="space-y-4">
              {order.timeline.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-4 h-4 rounded-full border-2 ${
                        item.status === 'Completed'
                          ? 'bg-green-500 border-green-500'
                          : item.status === 'In Progress'
                          ? 'bg-orange-500 border-orange-500'
                          : 'bg-gray-300 border-gray-300'
                      }`}
                    />
                    {index < order.timeline.length - 1 && (
                      <div className="w-0.5 h-12 bg-border my-2" />
                    )}
                  </div>
                  <div className="flex-1 pt-1">
                    <p className="font-semibold text-foreground">{item.stage}</p>
                    <p className={`text-sm ${
                      item.status === 'Completed'
                        ? 'text-green-600'
                        : item.status === 'In Progress'
                        ? 'text-orange-600'
                        : 'text-muted-foreground'
                    }`}>
                      {item.status}
                    </p>
                    {item.worker && (
                      <p className="text-sm text-muted-foreground">Worker: {item.worker}</p>
                    )}
                    {item.completedAt && (
                      <p className="text-xs text-muted-foreground mt-1">
                        {new Date(item.completedAt).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Status Card */}
          <div className="bg-card rounded-lg border border-border p-6">
            <p className="text-sm text-muted-foreground mb-2">Current Status</p>
            <span
              className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                order.status === 'Delivered'
                  ? 'bg-green-100 dark:bg-green-950 text-green-700 dark:text-green-300'
                  : 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300'
              }`}
            >
              {order.status}
            </span>
          </div>

          {/* Dates */}
          <div className="bg-card rounded-lg border border-border p-6 space-y-4">
            <div>
              <p className="text-sm text-muted-foreground flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4" />
                Created
              </p>
              <p className="font-medium text-foreground">{order.createdAt}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground flex items-center gap-2 mb-1">
                <Calendar className="w-4 h-4" />
                Due Date
              </p>
              <p className="font-medium text-foreground">{order.dueDate}</p>
            </div>
          </div>

          {/* Customer Info */}
          {order.customer && (
            <div className="bg-card rounded-lg border border-border p-6">
              <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                <User className="w-4 h-4" />
                Customer
              </p>
              <p className="font-medium text-foreground">{order.customer}</p>
            </div>
          )}

          {/* Notes */}
          {order.notes && (
            <div className="bg-card rounded-lg border border-border p-6">
              <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                <FileText className="w-4 h-4" />
                Notes
              </p>
              <p className="text-sm text-foreground">{order.notes}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
