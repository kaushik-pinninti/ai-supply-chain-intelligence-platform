import { InventoryChart } from '@/components/dashboard/inventory-chart'
import { OrderStatusChart } from '@/components/dashboard/order-status-chart'
import { SupplierChart } from '@/components/dashboard/supplier-chart'
import { DemandChart } from '@/components/dashboard/demand-chart'
import { CostChart } from '@/components/dashboard/cost-chart'
import { KPICard } from '@/components/dashboard/kpi-card'
import { WarehouseChart } from '@/components/dashboard/warehouse-chart'
import {
  getInventorySummary,
  getOrderStatus,
  getSupplierPerformance,
  getDemandForecast,
  getCostAnalytics,
  getKPIMetrics,
  getWarehouseUtilization,
} from '@/app/actions/analytics'

export default async function Dashboard() {
  const [
    inventoryData,
    orderData,
    supplierData,
    demandData,
    costData,
    kpiData,
    warehouseData,
  ] = await Promise.all([
    getInventorySummary(),
    getOrderStatus(),
    getSupplierPerformance(),
    getDemandForecast(),
    getCostAnalytics(),
    getKPIMetrics(),
    getWarehouseUtilization(),
  ])

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Supply Chain Analytics</h1>
          <p className="text-muted-foreground">Real-time insights into your supply chain operations</p>
        </div>

        {/* KPI Metrics Row */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <KPICard data={kpiData} />
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <InventoryChart data={inventoryData} />
          <OrderStatusChart data={orderData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <WarehouseChart data={warehouseData} />
          <SupplierChart data={supplierData} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <DemandChart data={demandData} />
          <CostChart data={costData} />
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </main>
  )
}
