'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface WarehouseData {
  name: string
  capacity: number
  utilizationRate: number
  location: string
}

export function WarehouseChart({ data }: { data: WarehouseData[] }) {
  const chartData = data.map((item) => ({
    name: item.name,
    utilization: parseFloat(item.utilizationRate.toString()),
    capacity: item.capacity,
  }))

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-base">Warehouse Utilization</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" />
              <YAxis domain={[0, 100]} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: any) => `${value.toFixed(1)}%`}
              />
              <Bar dataKey="utilization" fill="var(--color-chart-1)" name="Utilization %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
