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
    color: "bg-success/10 text-success",
    iconColor: "text-success",
  },
  {
    icon: Clock,
    label: "Total Sessions",
    value: "24",
    description: "Last 7 days",
    color: "bg-medical-blue/10 text-medical-blue",
    iconColor: "text-medical-blue",
  },
  {
    icon: Eye,
    label: "Screen Time",
    value: "18.5",
    suffix: "h",
    description: "Total hours",
    color: "bg-medical-teal/10 text-medical-teal",
    iconColor: "text-medical-teal",
  },
  {
    icon: Activity,
    label: "Avg Blink Rate",
    value: "17.2",
    suffix: "/min",
    description: "Optimal range",
    color: "bg-warning/10 text-warning",
    iconColor: "text-warning",
  },
];

export function AnalyticsOverview() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="transition-all hover:shadow-md">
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
              <span className="text-3xl font-bold text-foreground">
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
                <span className={`font-bold ${stat.iconColor}`}>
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
