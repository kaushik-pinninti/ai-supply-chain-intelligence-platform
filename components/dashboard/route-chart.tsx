'use client'

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface RouteData {
  routeId: string
  distanceKm: number
  fuelConsumption?: number
  stopsCount: number
  vehicleType: string
}

export function RouteChart({ data }: { data: RouteData[] }) {
  const scatterData = data.map(route => ({
    x: route.distanceKm,
    y: route.fuelConsumption || 0,
    z: route.stopsCount * 20,
    name: route.routeId,
    vehicleType: route.vehicleType,
  }))

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-lg">Route Efficiency Analysis</CardTitle>
        <CardDescription>Distance vs Fuel consumption and stops</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis type="number" dataKey="x" name="Distance (km)" tick={{ fontSize: 12 }} />
            <YAxis type="number" dataKey="y" name="Fuel (L)" tick={{ fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--foreground)' }}
              cursor={{ strokeDasharray: '3 3' }}
            />
            <Scatter name="Routes" data={scatterData} fill="var(--chart-1)" />
          </ScatterChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
