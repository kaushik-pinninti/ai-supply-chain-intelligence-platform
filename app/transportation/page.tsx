import { ShipmentChart } from '@/components/dashboard/shipment-chart'
import { FleetChart } from '@/components/dashboard/fleet-chart'
import { RouteChart } from '@/components/dashboard/route-chart'
import { getShipmentStatus, getFleetMetrics, getRouteEfficiency, getLogisticsKpis } from '@/app/actions/analytics'

export const metadata = {
  title: 'Transportation | Supply Chain Dashboard',
  description: 'Real-time transportation and logistics tracking',
}

export default async function TransportationPage() {
  const [shipmentData, fleetData, routeData, logisticsData] = await Promise.all([
    getShipmentStatus(),
    getFleetMetrics(),
    getRouteEfficiency(),
    getLogisticsKpis(),
  ])

  const logisticsMetrics = logisticsData.filter(k => k.carrierName === null)

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">🚚 Transportation & Logistics</h1>
          <p className="text-muted-foreground">Monitor shipments, fleet, and route efficiency</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {logisticsMetrics.slice(0, 4).map((metric) => (
            <div key={metric.kpiName} className="bg-card rounded-lg p-4 border border-border">
              <p className="text-sm text-muted-foreground truncate">{metric.kpiName}</p>
              <p className="text-2xl font-bold text-foreground mt-1">
                {parseFloat(metric.kpiValue).toFixed(1)}
                <span className="text-sm text-muted-foreground ml-1">{metric.unit}</span>
              </p>
              {metric.targetValue && (
                <p className="text-xs text-muted-foreground mt-1">
                  Target: {parseFloat(metric.targetValue).toFixed(1)}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Main Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <ShipmentChart data={shipmentData} />
          <FleetChart data={fleetData} />
        </div>

        <div className="grid grid-cols-1 gap-6 mb-8">
          <RouteChart data={routeData} />
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          <p>Last updated: {new Date().toLocaleString()}</p>
        </div>
      </div>
    </main>
  )
}
