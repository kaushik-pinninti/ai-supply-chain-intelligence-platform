'use client'

import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface SupplierData {
  supplierName: string
  onTimeDeliveryRate: number
  qualityScore: number
  avgLeadTimeDays: number
}

export function SupplierChart({ data }: { data: SupplierData[] }) {
  const chartData = data.map((item) => ({
    name: item.supplierName,
    x: parseFloat(item.onTimeDeliveryRate.toString()),
    y: parseFloat(item.qualityScore.toString()),
    leadTime: item.avgLeadTimeDays,
  }))

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-base">Supplier Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="x" type="number" name="On-Time Delivery %" />
              <YAxis dataKey="y" type="number" name="Quality Score" />
              <Tooltip 
                cursor={{ strokeDasharray: '3 3' }}
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: any, name: string) => {
                  if (name === 'x') return [`${value}%`, 'On-Time Delivery']
                  if (name === 'y') return [`${value}%`, 'Quality Score']
                  return value
                }}
              />
              <Scatter name="Suppliers" data={chartData} fill="var(--color-chart-1)" />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
