export interface DashboardMetrics {
  totalOrders: number
  deliveredOrders: number
  inTransitOrders: number
  averageInventoryLevel: number
  warehouseUtilizationAvg: number
  topSupplier: string
  totalShippingCost: number
}

export function calculateMetrics(data: {
  orders: any[]
  inventory: any[]
  warehouses: any[]
  suppliers: any[]
  costs: any[]
}) {
  const metrics: DashboardMetrics = {
    totalOrders: data.orders?.length || 0,
    deliveredOrders: data.orders?.filter((o) => o.status === 'Delivered').length || 0,
    inTransitOrders: data.orders?.filter((o) => o.status === 'In Transit').length || 0,
    averageInventoryLevel:
      data.inventory?.reduce((sum, inv) => sum + inv.quantity, 0) / (data.inventory?.length || 1) || 0,
    warehouseUtilizationAvg:
      data.warehouses?.reduce((sum, w) => sum + parseFloat(w.utilizationRate), 0) / (data.warehouses?.length || 1) ||
      0,
    topSupplier: data.suppliers?.[0]?.supplierName || 'N/A',
    totalShippingCost: data.costs?.reduce((sum, c) => sum + parseFloat(c.totalCost), 0) || 0,
  }
  return metrics
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    Delivered: 'text-green-500',
    'In Transit': 'text-blue-500',
    Processing: 'text-yellow-500',
    'On Hold': 'text-red-500',
  }
  return colors[status] || 'text-gray-500'
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
  }).format(value)
}

export function formatPercentage(value: number): string {
  return `${value.toFixed(1)}%`
}

export function formatDate(date: Date | string): string {
  const d = new Date(date)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}
