import { CostChart } from '@/components/dashboard/cost-chart'
import { CostTrendsChart } from '@/components/dashboard/cost-trends-chart'
import { getCostAnalytics, getShippingCosts } from '@/app/actions/analytics'

export const metadata = {
  title: 'Costs | Supply Chain Dashboard',
  description: 'Cost analysis and shipping expenses',
}

export default async function CostsPage() {
  const [costData, shippingData] = await Promise.all([
    getCostAnalytics(),
    getShippingCosts(),
  ])

  const totalCost = costData.reduce((sum, c) => sum + (parseFloat(c.totalCost) || 0), 0)
  const avgCostPerShipment = costData.length > 0 ? (totalCost / costData.reduce((sum, c) => sum + (c.count || 0), 0)).toFixed(2) : 0

  // Prepare time-series data
  const costsByDay = shippingData.reduce((acc, item) => {
    const date = new Date(item.createdAt).toLocaleDateString()
    const existing = acc.find(d => d.date === date)
    if (existing) {
      existing.cost += parseFloat(item.cost)
      existing.count += 1
    } else {
      acc.push({ date, cost: parseFloat(item.cost), count: 1 })
    }
    return acc
  }, [] as Array<{ date: string; cost: number; count: number }>)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">💰 Cost Analytics</h1>
          <p className="text-muted-foreground">Track shipping costs and expense trends</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">Total Shipping Cost</p>
            <p className="text-2xl font-bold text-foreground mt-1">${totalCost.toFixed(2)}</p>
            <p className="text-xs text-muted-foreground mt-1">this period</p>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">Avg Cost/Shipment</p>
            <p className="text-2xl font-bold text-foreground mt-1">${avgCostPerShipment}</p>
            <p className="text-xs text-muted-foreground mt-1">per shipment</p>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">Top Carrier</p>
            <p className="text-2xl font-bold text-foreground mt-1">
              {costData.length > 0 ? costData[0].carrier : 'N/A'}
            </p>
            <p className="text-xs text-muted-foreground mt-1">by volume</p>
          </div>
          <div className="bg-card rounded-lg p-4 border border-border">
            <p className="text-sm text-muted-foreground">Carriers Used</p>
            <p className="text-2xl font-bold text-foreground mt-1">{costData.length}</p>
            <p className="text-xs text-muted-foreground mt-1">active partners</p>
          </div>
        </div>

        {/* Main Charts */}
        <div className="grid grid-cols-1 gap-6 mb-8">
          <CostTrendsChart data={costsByDay} />
        </div>

        {/* Carrier Breakdown */}
        <div className="grid grid-cols-1 gap-6 mb-8">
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
