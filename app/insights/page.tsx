import { getKPIMetrics, getSupplierPerformance, getOrderStatus, getInventorySummary } from '@/app/actions/analytics'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export const metadata = {
  title: 'Insights | Supply Chain Dashboard',
  description: 'Business intelligence and actionable insights',
}

export default async function InsightsPage() {
  const [kpiData, supplierData, orderData, inventoryData] = await Promise.all([
    getKPIMetrics(),
    getSupplierPerformance(),
    getOrderStatus(),
    getInventorySummary(),
  ])

  // Calculate performance indicators
  const onTimeDelivery = kpiData.find(k => k.metricName === 'On-Time Delivery %')
  const fillRate = kpiData.find(k => k.metricName === 'Fill Rate %')
  const inventoryTurnover = kpiData.find(k => k.metricName === 'Inventory Turnover')
  const fulfillmentTime = kpiData.find(k => k.metricName === 'Order Fulfillment Time (days)')
  const supplierQuality = kpiData.find(k => k.metricName === 'Supplier Quality Score')
  const warehouseUtil = kpiData.find(k => k.metricName === 'Warehouse Utilization %')

  // Identify top performers
  const topSupplier = supplierData.sort((a, b) => 
    parseFloat(b.onTimeDeliveryRate) - parseFloat(a.onTimeDeliveryRate)
  )[0]

  const orderCounts = orderData.reduce((acc, o) => {
    acc[o.status] = o.count
    return acc
  }, {} as Record<string, number>)

  // Low stock items
  const lowStockItems = inventoryData.filter(i => i.quantity <= i.reorderPoint)

  // Performance status helper
  const getStatus = (value: number, target: number) => {
    const percentage = (value / target) * 100
    if (percentage >= 95) return { label: 'Excellent', color: 'text-green-600 dark:text-green-400' }
    if (percentage >= 85) return { label: 'Good', color: 'text-blue-600 dark:text-blue-400' }
    if (percentage >= 75) return { label: 'Fair', color: 'text-yellow-600 dark:text-yellow-400' }
    return { label: 'Needs Attention', color: 'text-red-600 dark:text-red-400' }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">💡 Business Insights</h1>
          <p className="text-muted-foreground">Key performance indicators and actionable recommendations</p>
        </div>

        {/* Performance Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {onTimeDelivery && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">On-Time Delivery</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-foreground">{onTimeDelivery.metricValue}%</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: {onTimeDelivery.targetValue}%
                    </p>
                  </div>
                  <p className={`text-sm font-semibold ${getStatus(parseFloat(onTimeDelivery.metricValue), parseFloat(onTimeDelivery.targetValue || '100')).color}`}>
                    {getStatus(parseFloat(onTimeDelivery.metricValue), parseFloat(onTimeDelivery.targetValue || '100')).label}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {fillRate && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Fill Rate</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-foreground">{fillRate.metricValue}%</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: {fillRate.targetValue}%
                    </p>
                  </div>
                  <p className={`text-sm font-semibold ${getStatus(parseFloat(fillRate.metricValue), parseFloat(fillRate.targetValue || '100')).color}`}>
                    {getStatus(parseFloat(fillRate.metricValue), parseFloat(fillRate.targetValue || '100')).label}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}

          {fulfillmentTime && (
            <Card>
              <CardHeader>
                <CardTitle className="text-sm">Fulfillment Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-end justify-between">
                  <div>
                    <p className="text-3xl font-bold text-foreground">{fulfillmentTime.metricValue} days</p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Target: {fulfillmentTime.targetValue} days
                    </p>
                  </div>
                  <p className={`text-sm font-semibold ${parseFloat(fulfillmentTime.metricValue) <= parseFloat(fulfillmentTime.targetValue || '10') ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                    {parseFloat(fulfillmentTime.metricValue) <= parseFloat(fulfillmentTime.targetValue || '10') ? 'On Track' : 'Delayed'}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recommendations Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Performers */}
          <Card>
            <CardHeader>
              <CardTitle>Top Performing Suppliers</CardTitle>
              <CardDescription>Best on-time delivery rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {supplierData.slice(0, 5).map((supplier) => (
                  <div key={supplier.supplierName} className="flex items-center justify-between pb-3 border-b border-border last:border-b-0">
                    <div>
                      <p className="font-medium text-foreground">{supplier.supplierName}</p>
                      <p className="text-sm text-muted-foreground">
                        Quality: {supplier.qualityScore} | Lead Time: {supplier.avgLeadTimeDays}d
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-green-600 dark:text-green-400">{supplier.onTimeDeliveryRate}%</p>
                      <p className="text-xs text-muted-foreground">On-Time</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Low Stock Alert */}
          <Card>
            <CardHeader>
              <CardTitle>⚠️ Low Stock Items</CardTitle>
              <CardDescription>Items below reorder point</CardDescription>
            </CardHeader>
            <CardContent>
              {lowStockItems.length > 0 ? (
                <div className="space-y-3">
                  {lowStockItems.slice(0, 5).map((item) => (
                    <div key={item.id} className="flex items-center justify-between p-3 bg-destructive/10 rounded-lg border border-destructive/20">
                      <div className="flex-1">
                        <p className="font-medium text-foreground text-sm">{item.productName}</p>
                        <p className="text-xs text-muted-foreground">
                          Current: {item.quantity} | Reorder: {item.reorderPoint}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-bold text-destructive">
                          {Math.round((item.quantity / item.reorderPoint) * 100)}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">All items above reorder point ✓</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Order Status Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Order Distribution</CardTitle>
            <CardDescription>Current order status breakdown</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(orderCounts).map(([status, count]) => (
                <div key={status} className="text-center p-4 bg-card rounded-lg border border-border">
                  <p className="text-2xl font-bold text-foreground">{count}</p>
                  <p className="text-sm text-muted-foreground mt-1">{status}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle>📋 Actionable Recommendations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {lowStockItems.length > 0 && (
                <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                  <p className="font-semibold text-yellow-900 dark:text-yellow-200 mb-1">Inventory Alert</p>
                  <p className="text-sm text-yellow-800 dark:text-yellow-300">
                    {lowStockItems.length} products are below reorder point. Consider increasing purchases to avoid stockouts.
                  </p>
                </div>
              )}

              {onTimeDelivery && parseFloat(onTimeDelivery.metricValue) < 90 && (
                <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg border border-red-200 dark:border-red-800">
                  <p className="font-semibold text-red-900 dark:text-red-200 mb-1">Delivery Performance</p>
                  <p className="text-sm text-red-800 dark:text-red-300">
                    On-time delivery rate at {onTimeDelivery.metricValue}%. Review carrier performance and optimize routes.
                  </p>
                </div>
              )}

              {fulfillmentTime && parseFloat(fulfillmentTime.metricValue) > parseFloat(fulfillmentTime.targetValue || '5') && (
                <div className="p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg border border-orange-200 dark:border-orange-800">
                  <p className="font-semibold text-orange-900 dark:text-orange-200 mb-1">Fulfillment Efficiency</p>
                  <p className="text-sm text-orange-800 dark:text-orange-300">
                    Average fulfillment time exceeds target. Streamline picking and packing processes.
                  </p>
                </div>
              )}

              {topSupplier && (
                <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                  <p className="font-semibold text-green-900 dark:text-green-200 mb-1">Partnership Opportunity</p>
                  <p className="text-sm text-green-800 dark:text-green-300">
                    {topSupplier.supplierName} has excellent performance. Consider expanding partnership opportunities.
                  </p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </main>
  )
}
