'use client'

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface DemandData {
  productName: string
  forecastDate: Date | string
  predictedQuantity: number
  confidenceLevel: number
}

export function DemandChart({ data }: { data: DemandData[] }) {
  const chartData = data.map((item) => ({
    date: new Date(item.forecastDate).toLocaleDateString(),
    [item.productName]: item.predictedQuantity,
    confidence: item.confidenceLevel,
  }))

  const uniqueProducts = [...new Set(data.map((d) => d.productName))]

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-base">Demand Forecast</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '0.5rem',
                }}
              />
              <Legend />
              {uniqueProducts.map((product, idx) => (
                <Line
                  key={product}
                  type="monotone"
                  dataKey={product}
                  stroke={`var(--color-chart-${(idx % 5) + 1})`}
                  strokeWidth={2}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
