'use client'

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

interface ShipmentData {
  status: string
  count: number
  totalWeight?: number
  carrier: string
}

const statusColors: Record<string, string> = {
  'Delivered': 'var(--chart-1)',
  'In Transit': 'var(--chart-2)',
  'Processing': 'var(--chart-3)',
  'On Hold': 'var(--chart-4)',
}

export function ShipmentChart({ data }: { data: ShipmentData[] }) {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-lg">Shipment Status Overview</CardTitle>
        <CardDescription>Distribution of active shipments by status</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="status" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 12 }} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--card)', border: '1px solid var(--border)' }}
              labelStyle={{ color: 'var(--foreground)' }}
            />
            <Legend />
            <Bar dataKey="count" fill="var(--chart-1)" name="Shipments" radius={[8, 8, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={statusColors[entry.status] || 'var(--chart-1)'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
