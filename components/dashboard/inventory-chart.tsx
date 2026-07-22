'use client'

import { Treemap, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

interface InventoryData {
  warehouseName: string
  productName: string
  quantity: number
  warehouseId: number
}

export function InventoryChart({ data }: { data: InventoryData[] }) {
  const treemapData = data.map((item) => ({
    name: `${item.productName}`,
    value: item.quantity,
    warehouse: item.warehouseName,
  }))

  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle className="text-base">Inventory Levels</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <Treemap
              data={treemapData}
              dataKey="value"
              stroke="var(--color-border)"
              fill="var(--color-chart-1)"
            >
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'var(--color-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '0.5rem',
                }}
                formatter={(value: any) => `${value} units`}
              />
            </Treemap>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
