"use client";

import { Heart, Battery, Timer, CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface HealthIndicatorsProps {
  healthScore: number;
  fatigueLevel: "low" | "medium" | "high";
  breakTimeRemaining: number;
  isTracking: boolean;
}

function formatBreakTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function HealthIndicators({
  healthScore,
  fatigueLevel,
  breakTimeRemaining,
  isTracking,
}: HealthIndicatorsProps) {
  const getHealthScoreColor = () => {
    if (healthScore >= 80) return "text-success";
    if (healthScore >= 60) return "text-warning";
    return "text-destructive";
  };

  const getHealthScoreBg = () => {
    if (healthScore >= 80) return "bg-success";
    if (healthScore >= 60) return "bg-warning";
    return "bg-destructive";
  };

  const getFatigueConfig = () => {
    switch (fatigueLevel) {
      case "low":
        return {
          icon: CheckCircle2,
          label: "Low Fatigue",
          color: "text-success",
          bg: "bg-success/10",
        };
      case "medium":
        return {
          icon: AlertTriangle,
          label: "Medium Fatigue",
          color: "text-warning",
          bg: "bg-warning/10",
        };
      case "high":
        return {
          icon: XCircle,
          label: "High Fatigue",
          color: "text-destructive",
          bg: "bg-destructive/10",
        };
    }
  };

  const fatigue = getFatigueConfig();
  const FatigueIcon = fatigue.icon;

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Heart className="h-4 w-4 text-medical-teal" />
          Health Indicators
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Eye Health Score */}
        <div className="rounded-lg border bg-gradient-to-br from-medical-teal-light to-background p-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-muted-foreground">
              Eye Health Score
            </p>
            <div
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                healthScore >= 80
                  ? "bg-success/10 text-success"
                  : healthScore >= 60
                  ? "bg-warning/10 text-warning"
                  : "bg-destructive/10 text-destructive"
              }`}
            >
              {healthScore >= 80
                ? "Excellent"
                : healthScore >= 60
                ? "Good"
                : "Needs Attention"}
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className={`text-4xl font-bold ${getHealthScoreColor()}`}>
              {isTracking ? healthScore : "--"}
            </span>
            <span className="text-lg text-muted-foreground">/100</span>
          </div>
          <Progress
            value={isTracking ? healthScore : 0}
            className="mt-3 h-2"
            indicatorClassName={getHealthScoreBg()}
          />
        </div>

        {/* Fatigue Level */}
        <div className={`rounded-lg border p-4 ${fatigue.bg}`}>
          <div className="flex items-center gap-3">
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${fatigue.bg}`}
            >
              <FatigueIcon className={`h-5 w-5 ${fatigue.color}`} />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Fatigue Level</p>
              <p className={`text-lg font-semibold ${fatigue.color}`}>
                {isTracking ? fatigue.label : "Not Tracking"}
              </p>
            </div>
          </div>
        </div>

        {/* Break Timer */}
        <div className="rounded-lg border bg-medical-blue/5 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-medical-blue/10">
              <Timer className="h-5 w-5 text-medical-blue" />
            </div>
            <div className="flex-1">
              <p className="text-xs text-muted-foreground">Next Break In</p>
              <p className="text-2xl font-bold font-mono text-foreground">
                {isTracking ? formatBreakTime(breakTimeRemaining) : "20:00"}
              </p>
            </div>
          </div>
          <div className="mt-3 rounded-lg bg-muted/50 p-2">
            <p className="text-center text-xs text-muted-foreground">
              20-20-20 Rule: Look at something 20ft away for 20 seconds
            </p>
          </div>
        </div>

        {/* Health Status Card */}
        <div
          className={`rounded-lg p-4 text-center ${
            isTracking
              ? healthScore >= 80
                ? "bg-success/10 border border-success/20"
                : healthScore >= 60
                ? "bg-warning/10 border border-warning/20"
                : "bg-destructive/10 border border-destructive/20"
              : "bg-muted/30 border"
          }`}
        >
          {isTracking ? (
            <>
              {healthScore >= 80 && (
                <p className="font-semibold text-success">Eyes Healthy</p>
              )}
              {healthScore >= 60 && healthScore < 80 && (
                <p className="font-semibold text-warning">Blink More Often</p>
              )}
              {healthScore < 60 && (
                <p className="font-semibold text-destructive">Take a Break</p>
              )}
            </>
          ) : (
            <p className="font-medium text-muted-foreground">
              Start tracking to see your eye health status
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
