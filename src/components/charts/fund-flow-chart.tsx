"use client"

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const fundFlowData = [
  { state: "Maharashtra", allocated: 4000, disbursed: 3200 },
  { state: "Uttar Pradesh", allocated: 5500, disbursed: 4100 },
  { state: "Tamil Nadu", allocated: 3200, disbursed: 3000 },
  { state: "Karnataka", allocated: 3800, disbursed: 3100 },
  { state: "Gujarat", allocated: 3500, disbursed: 2800 },
  { state: "Rajasthan", allocated: 2800, disbursed: 2100 },
  { state: "West Bengal", allocated: 2500, disbursed: 1800 },
]

export function FundFlowChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Fund Flow: Centre to States (in Cr)</CardTitle>
        <CardDescription>
          Tracking fund allocation and disbursement across major states.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={400}>
          <BarChart data={fundFlowData} layout="vertical" margin={{ left: 10, right: 20 }}>
            <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis type="category" dataKey="state" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} width={80} />
            <Tooltip
              cursor={{ fill: 'hsl(var(--muted))' }}
              contentStyle={{ 
                background: 'hsl(var(--background))', 
                border: '1px solid hsl(var(--border))',
                borderRadius: 'var(--radius)'
              }}
            />
            <Legend wrapperStyle={{fontSize: "0.8rem"}}/>
            <Bar dataKey="allocated" name="Allocated" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} />
            <Bar dataKey="disbursed" name="Disbursed" fill="hsl(var(--chart-2))" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
