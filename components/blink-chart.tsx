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
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <TrendingUp className="h-5 w-5 text-medical-teal" />
          Blink Rate Trend
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="hsl(var(--border))"
                opacity={0.5}
              />
              <XAxis
                dataKey="session"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                domain={[10, 25]}
                tickFormatter={(value) => `${value}`}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "0.5rem",
                  boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
                }}
                labelStyle={{
                  color: "hsl(var(--foreground))",
                  fontWeight: 600,
                }}
                formatter={(value: number) => [
                  `${value.toFixed(1)} /min`,
                  "Blink Rate",
                ]}
              />
              {/* Optimal range reference lines */}
              <ReferenceLine
                y={15}
                stroke="hsl(var(--success))"
                strokeDasharray="5 5"
                opacity={0.5}
              />
              <ReferenceLine
                y={20}
                stroke="hsl(var(--success))"
                strokeDasharray="5 5"
                opacity={0.5}
              />
              <Line
                type="monotone"
                dataKey="blinkRate"
                stroke="hsl(var(--medical-teal))"
                strokeWidth={3}
                dot={{
                  fill: "hsl(var(--medical-teal))",
                  strokeWidth: 2,
                  r: 4,
                }}
                activeDot={{
                  r: 6,
                  fill: "hsl(var(--medical-teal))",
                  stroke: "hsl(var(--background))",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-medical-teal" />
            <span className="text-muted-foreground">Blink Rate</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-0.5 w-6 border-t-2 border-dashed border-success" />
            <span className="text-muted-foreground">Optimal Range (15-20)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
