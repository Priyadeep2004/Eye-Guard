"use client";

import { Award, Clock, Eye, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    icon: Award,
    label: "Wellness Score",
    value: "92",
    suffix: "/100",
    grade: "A+",
    color: "bg-heal/10",
    iconColor: "text-heal",
  },
  {
    icon: Clock,
    label: "Total Sessions",
    value: "24",
    description: "Last 7 days",
    color: "bg-brand/10",
    iconColor: "text-brand",
  },
  {
    icon: Eye,
    label: "Screen Time",
    value: "18.5",
    suffix: "h",
    description: "Total hours",
    color: "bg-calm/10",
    iconColor: "text-calm",
  },
  {
    icon: Activity,
    label: "Avg Blink Rate",
    value: "17.2",
    suffix: "/min",
    description: "Optimal range",
    color: "bg-warning/10",
    iconColor: "text-warning",
  },
];

export function AnalyticsOverview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="hover:shadow-soft-lg transition-all duration-300">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </p>
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.color}`}
              >
                <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
              </div>
            </div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl font-semibold text-foreground">
                {stat.value}
              </span>
              {stat.suffix && (
                <span className="text-lg text-muted-foreground">
                  {stat.suffix}
                </span>
              )}
            </div>
            {stat.grade && (
              <div className="mt-2">
                <span className="text-sm text-muted-foreground">Grade: </span>
                <span className={`font-semibold ${stat.iconColor}`}>
                  {stat.grade}
                </span>
              </div>
            )}
            {stat.description && (
              <p className="mt-2 text-sm text-muted-foreground">
                {stat.description}
              </p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
