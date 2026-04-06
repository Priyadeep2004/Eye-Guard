"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EyeTrackingPanel } from "@/components/eye-tracking-panel";
import { TrackingStats } from "@/components/tracking-stats";
import { HealthIndicators } from "@/components/health-indicators";
import { useEyeTracker } from "@/hooks/use-eye-tracker";
import { Shield } from "lucide-react";

export default function MonitorPage() {
  const eyeTracker = useEyeTracker();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-28 pb-12">
        <div className="mx-auto max-w-6xl px-6">
          {/* Page Header */}
          <div className="mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-soft">
              <Shield className="h-4 w-4 text-heal" />
              <span className="text-sm font-medium text-foreground">
                Live Monitoring Active
              </span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Eye Health Monitor
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
              Real-time eye tracking and blink detection powered by AI. All
              processing happens locally on your device.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {/* Main Camera Panel */}
            <div className="lg:col-span-2">
              <EyeTrackingPanel
                videoRef={eyeTracker.videoRef}
                canvasRef={eyeTracker.canvasRef}
                isTracking={eyeTracker.isTracking}
                isLoading={eyeTracker.isLoading}
                error={eyeTracker.error}
                onStart={eyeTracker.startTracking}
                onStop={eyeTracker.stopTracking}
              />
            </div>

            {/* Stats Panel */}
            <div className="space-y-6">
              <TrackingStats
                sessionDuration={eyeTracker.sessionDuration}
                blinkCount={eyeTracker.blinkCount}
                blinkRate={eyeTracker.blinkRate}
                earValue={eyeTracker.earValue}
                isTracking={eyeTracker.isTracking}
              />

              <HealthIndicators
                healthScore={eyeTracker.healthScore}
                fatigueLevel={eyeTracker.fatigueLevel}
                breakTimeRemaining={eyeTracker.breakTimeRemaining}
                isTracking={eyeTracker.isTracking}
              />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
