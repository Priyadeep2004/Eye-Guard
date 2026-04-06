"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { session: "Mon", blinkRate: 15.2 },
  { session: "Tue", blinkRate: 17.8 },
  { session: "Wed", blinkRate: 14.5 },
  { session: "Thu", blinkRate: 18.2 },
  { session: "Fri", blinkRate: 16.9 },
  { session: "Sat", blinkRate: 19.1 },
  { session: "Sun", blinkRate: 17.5 },
];

export function BlinkChart() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-3 text-base font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-heal/10">
            <TrendingUp className="h-4 w-4 text-heal" />
          </div>
          Blink Rate Trend
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
                opacity={0.5}
              />
              <XAxis
                dataKey="session"
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[10, 25]}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--color-card)",
                  border: "1px solid var(--color-border)",
                  borderRadius: "0.75rem",
                  boxShadow: "0 4px 12px -4px rgb(0 0 0 / 0.1)",
                }}
                labelStyle={{
                  color: "var(--color-foreground)",
                  fontWeight: 600,
                }}
                formatter={(value: number) => [
                  `${value.toFixed(1)} /min`,
                  "Blink Rate",
                ]}
              />
              <ReferenceLine
                y={15}
                stroke="var(--color-heal)"
                strokeDasharray="5 5"
                opacity={0.5}
              />
              <ReferenceLine
                y={20}
                stroke="var(--color-heal)"
                strokeDasharray="5 5"
                opacity={0.5}
              />
              <Line
                type="monotone"
                dataKey="blinkRate"
                stroke="var(--color-brand)"
                strokeWidth={3}
                dot={{
                  fill: "var(--color-brand)",
                  strokeWidth: 2,
                  r: 4,
                }}
                activeDot={{
                  r: 6,
                  fill: "var(--color-brand)",
                  stroke: "var(--color-background)",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-brand" />
            <span className="text-muted-foreground">Blink Rate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-6 border-t-2 border-dashed border-heal" />
            <span className="text-muted-foreground">Optimal (15-20)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
