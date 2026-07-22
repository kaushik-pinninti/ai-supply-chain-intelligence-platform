'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface FleetData {
  vehicleType: string
  totalCapacityKg?: number
  activeVehicles?: number
  totalVehicles?: number
}

export function FleetChart({ data }: { data: FleetData[] }) {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-lg">Fleet Status & Capacity</CardTitle>
        <CardDescription>Vehicle availability and capacity utilization</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="vehicleType" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="left" tick={{ fontSize: 12 }} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Bar yAxisId="left" dataKey="activeVehicles" fill="var(--chart-1)" name="Active Vehicles" radius={[8, 8, 0, 0]} />
            <Bar yAxisId="right" dataKey="totalCapacityKg" fill="var(--chart-2)" name="Capacity (kg)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
