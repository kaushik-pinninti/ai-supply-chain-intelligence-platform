'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ArrowUp, ArrowDown } from 'lucide-react'

interface KPIData {
  metricName: string
  metricValue: number
  targetValue: number | null
}

function getStatusColor(value: number, target: number | null): string {
  if (!target) return 'text-blue-500'
  if (value >= target) return 'text-green-500'
  if (value >= target * 0.9) return 'text-yellow-500'
  return 'text-red-500'
}

function getStatusIcon(value: number, target: number | null) {
  if (!target) return null
  if (value >= target) return <ArrowUp className="w-4 h-4" />
  return <ArrowDown className="w-4 h-4" />
}

export function KPICard({ data }: { data: KPIData[] }) {
  return (
    <div className="col-span-1">
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Key Performance Indicators</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.map((metric) => (
              <div key={metric.metricName} className="flex items-between justify-between py-2 border-b border-border last:border-0">
                <div>
                  <p className="text-sm text-muted-foreground">{metric.metricName}</p>
                  <p className={`text-lg font-semibold ${getStatusColor(parseFloat(metric.metricValue.toString()), metric.targetValue ? parseFloat(metric.targetValue.toString()) : null)}`}>
                    {parseFloat(metric.metricValue.toString()).toFixed(1)}
                  </p>
                </div>
                <div className="text-right">
                  {metric.targetValue && (
                    <>
                      <p className="text-xs text-muted-foreground">Target: {parseFloat(metric.targetValue.toString()).toFixed(1)}</p>
                      <div className={`flex items-center gap-1 ${getStatusColor(parseFloat(metric.metricValue.toString()), parseFloat(metric.targetValue.toString()))}`}>
                        {getStatusIcon(parseFloat(metric.metricValue.toString()), parseFloat(metric.targetValue.toString()))}
                      </div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
