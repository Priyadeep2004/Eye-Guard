"use client";

import { Clock, Eye, Activity, Gauge } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface TrackingStatsProps {
  sessionDuration: number;
  blinkCount: number;
  blinkRate: number;
  earValue: number;
  isTracking: boolean;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}

export function TrackingStats({
  sessionDuration,
  blinkCount,
  blinkRate,
  earValue,
  isTracking,
}: TrackingStatsProps) {
  // Calculate blink rate progress (optimal is 15-20, max display at 30)
  const blinkRateProgress = Math.min(100, (blinkRate / 30) * 100);

  // Determine blink rate status
  const getBlinkRateStatus = () => {
    if (blinkRate >= 15 && blinkRate <= 20) return "optimal";
    if (blinkRate >= 12 && blinkRate <= 25) return "good";
    return "warning";
  };

  const blinkStatus = getBlinkRateStatus();

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center gap-2 text-base">
          <Activity className="h-4 w-4 text-medical-teal" />
          Session Statistics
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Session Duration */}
        <div className="rounded-lg border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-medical-blue/10">
              <Clock className="h-5 w-5 text-medical-blue" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Session Duration</p>
              <p className="text-2xl font-bold text-foreground font-mono">
                {formatDuration(sessionDuration)}
              </p>
            </div>
          </div>
        </div>

        {/* Blink Count */}
        <div className="rounded-lg border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
              <Eye className="h-5 w-5 text-success" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Total Blinks</p>
              <p className="text-2xl font-bold text-foreground">{blinkCount}</p>
            </div>
          </div>
        </div>

        {/* Blink Rate */}
        <div className="rounded-lg border bg-muted/30 p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                  blinkStatus === "optimal"
                    ? "bg-success/10"
                    : blinkStatus === "good"
                    ? "bg-warning/10"
                    : "bg-destructive/10"
                }`}
              >
                <Activity
                  className={`h-5 w-5 ${
                    blinkStatus === "optimal"
                      ? "text-success"
                      : blinkStatus === "good"
                      ? "text-warning"
                      : "text-destructive"
                  }`}
                />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Blink Rate</p>
                <p className="text-2xl font-bold text-foreground">
                  {blinkRate}
                  <span className="text-sm font-normal text-muted-foreground">
                    {" "}
                    /min
                  </span>
                </p>
              </div>
            </div>
            <div
              className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                blinkStatus === "optimal"
                  ? "bg-success/10 text-success"
                  : blinkStatus === "good"
                  ? "bg-warning/10 text-warning"
                  : "bg-destructive/10 text-destructive"
              }`}
            >
              {blinkStatus === "optimal"
                ? "Optimal"
                : blinkStatus === "good"
                ? "Good"
                : "Low"}
            </div>
          </div>
          <Progress
            value={isTracking ? blinkRateProgress : 0}
            className="mt-3 h-2"
            indicatorClassName={
              blinkStatus === "optimal"
                ? "bg-success"
                : blinkStatus === "good"
                ? "bg-warning"
                : "bg-destructive"
            }
          />
          <p className="mt-1 text-xs text-muted-foreground">
            Optimal range: 15-20 blinks/min
          </p>
        </div>

        {/* Eye Aspect Ratio */}
        <div className="rounded-lg border bg-muted/30 p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-medical-teal/10">
              <Gauge className="h-5 w-5 text-medical-teal" />
            </div>
            <div>
              <p className="text-xs text-muted-foreground">Eye Aspect Ratio</p>
              <p className="text-2xl font-bold font-mono text-foreground">
                {earValue > 0 ? earValue.toFixed(3) : "---"}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
