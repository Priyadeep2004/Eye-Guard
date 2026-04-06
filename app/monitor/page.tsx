"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { EyeTrackingPanel } from "@/components/eye-tracking-panel";
import { TrackingStats } from "@/components/tracking-stats";
import { HealthIndicators } from "@/components/health-indicators";
import { useEyeTracker } from "@/hooks/use-eye-tracker";

export default function MonitorPage() {
  const eyeTracker = useEyeTracker();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">
              Eye Health Monitor
            </h1>
            <p className="mt-2 text-muted-foreground">
              Real-time eye tracking and blink detection powered by AI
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
