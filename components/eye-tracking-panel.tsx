"use client";

import { RefObject } from "react";
import { Camera, Loader2, StopCircle, AlertCircle, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface EyeTrackingPanelProps {
  videoRef: RefObject<HTMLVideoElement | null>;
  canvasRef: RefObject<HTMLCanvasElement | null>;
  isTracking: boolean;
  isLoading: boolean;
  error: string | null;
  onStart: () => void;
  onStop: () => void;
}

export function EyeTrackingPanel({
  videoRef,
  canvasRef,
  isTracking,
  isLoading,
  error,
  onStart,
  onStop,
}: EyeTrackingPanelProps) {
  return (
    <Card className="overflow-hidden border-border">
      <CardHeader className="border-b border-border bg-secondary/30">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-3 text-lg font-semibold">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand/10">
              <Camera className="h-5 w-5 text-brand" />
            </div>
            Live Eye Tracking
          </CardTitle>
          {isTracking ? (
            <Button
              variant="destructive"
              size="sm"
              onClick={onStop}
              className="gap-2"
            >
              <StopCircle className="h-4 w-4" />
              Stop Session
            </Button>
          ) : (
            <Button
              size="sm"
              onClick={onStart}
              disabled={isLoading}
              className="gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Initializing...
                </>
              ) : (
                <>
                  <Camera className="h-4 w-4" />
                  Start Tracking
                </>
              )}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative aspect-video bg-secondary/30">
          {/* Video Element */}
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className={`h-full w-full object-cover ${isTracking ? "block" : "hidden"}`}
            style={{ transform: "scaleX(-1)" }}
          />

          {/* Canvas Overlay for Landmarks */}
          <canvas
            ref={canvasRef}
            className={`absolute inset-0 h-full w-full ${isTracking ? "block" : "hidden"}`}
            style={{ transform: "scaleX(-1)" }}
          />

          {/* Placeholder when not tracking */}
          {!isTracking && !isLoading && !error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl bg-brand/10">
                <Eye className="h-12 w-12 text-brand" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Ready to Monitor
              </h3>
              <p className="mt-3 max-w-sm text-muted-foreground">
                Click &quot;Start Tracking&quot; to begin real-time eye health
                monitoring. Your camera feed stays on your device.
              </p>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 text-center backdrop-blur-sm">
              <Loader2 className="mb-6 h-14 w-14 animate-spin text-brand" />
              <h3 className="text-xl font-semibold text-foreground">
                Loading AI Model...
              </h3>
              <p className="mt-3 text-muted-foreground">
                Please wait while we initialize the eye tracker
              </p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-destructive/10">
                <AlertCircle className="h-10 w-10 text-destructive" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">
                Error Starting Tracker
              </h3>
              <p className="mt-3 max-w-sm text-destructive">{error}</p>
              <Button variant="outline" size="sm" className="mt-6" onClick={onStart}>
                Try Again
              </Button>
            </div>
          )}

          {/* Tracking Indicator */}
          {isTracking && (
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full glass px-4 py-2 shadow-soft">
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-heal" />
              <span className="text-sm font-medium text-foreground">
                Tracking Active
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
