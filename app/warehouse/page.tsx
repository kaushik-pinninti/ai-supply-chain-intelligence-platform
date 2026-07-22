import { InventoryChart } from '@/components/dashboard/inventory-chart'
import { WarehouseChart } from '@/components/dashboard/warehouse-chart'
import { DemandChart } from '@/components/dashboard/demand-chart'
import { getInventorySummary, getWarehouseUtilization, getDemandForecast } from '@/app/actions/analytics'

export const metadata = {
  title: 'Warehouse | Supply Chain Dashboard',
  description: 'Inventory and warehouse management',
}

export default async function WarehousePage() {
  const [inventoryData, warehouseData, demandData] = await Promise.all([
    getInventorySummary(),
    getWarehouseUtilization(),
    getDemandForecast(),
  ])

  const totalInventory = inventoryData.reduce((sum, item) => sum + item.quantity, 0)
  const avgUtilization = warehouseData.length > 0
    ? (warehouseData.reduce((sum, w) => sum + parseFloat(w.utilizationRate), 0) / warehouseData.length).toFixed(1)
    : 0

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">📦 Warehouse Management</h1>
          <p className="text-muted-foreground">Monitor inventory levels, storage capacity, and demand</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">Total Inventory</p>
            <p className="text-2xl font-bold text-foreground mt-1">{totalInventory.toLocaleString()}</p>
            <p className="text-xs text-muted-foreground mt-1">units in stock</p>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">Avg Utilization</p>
            <p className="text-2xl font-bold text-foreground mt-1">{avgUtilization}%</p>
            <p className="text-xs text-muted-foreground mt-1">capacity used</p>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">Active Warehouses</p>
            <p className="text-2xl font-bold text-foreground mt-1">{warehouseData.length}</p>
            <p className="text-xs text-muted-foreground mt-1">locations</p>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">SKUs Tracked</p>
            <p className="text-2xl font-bold text-foreground mt-1">{new Set(inventoryData.map(i => i.productName)).size}</p>
            <p className="text-xs text-muted-foreground mt-1">unique products</p>
          </div>
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <InventoryChart data={inventoryData} />
          <WarehouseChart data={warehouseData} />
        </div>

        <div className="grid grid-cols-1 gap-6 mb-8">
          <DemandChart data={demandData} />
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </main>
  )
}
