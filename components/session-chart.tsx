"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const data = [
  { session: "Mon", duration: 120 },
  { session: "Tue", duration: 90 },
  { session: "Wed", duration: 150 },
  { session: "Thu", duration: 80 },
  { session: "Fri", duration: 200 },
  { session: "Sat", duration: 60 },
  { session: "Sun", duration: 110 },
];

export function SessionChart() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-3 text-base font-semibold">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-calm/10">
            <Clock className="h-4 w-4 text-calm" />
          </div>
          Session Duration
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 5, right: 10, left: 0, bottom: 5 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
                opacity={0.5}
                vertical={false}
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
                tickFormatter={(value) => `${value}m`}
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
                  `${value} minutes`,
                  "Duration",
                ]}
              />
              <Bar
                dataKey="duration"
                fill="var(--color-calm)"
                radius={[6, 6, 0, 0]}
                barSize={32}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 flex items-center justify-center gap-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-sm bg-calm" />
            <span className="text-muted-foreground">Session Duration (min)</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
