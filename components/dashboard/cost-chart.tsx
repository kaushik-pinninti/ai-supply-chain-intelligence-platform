'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface CostData {
  carrier: string
  totalCost: number
  avgDistance: number
  count: number
}

export function CostChart({ data }: { data: CostData[] }) {
  const chartData = data.map((item) => ({
    carrier: item.carrier,
    cost: parseFloat(item.totalCost.toString()),
    distance: parseFloat(item.avgDistance.toString()),
  }))

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-base">Shipping Cost Analysis</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="carrier" />
              <YAxis yAxisId="left" />
              <YAxis yAxisId="right" orientation="right" />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '0.5rem',
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="cost" fill="var(--color-chart-1)" name="Total Cost ($)" />
              <Bar yAxisId="right" dataKey="distance" fill="var(--color-chart-2)" name="Avg Distance (mi)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
