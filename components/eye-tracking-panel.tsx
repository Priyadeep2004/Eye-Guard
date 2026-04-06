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
    <Card className="overflow-hidden">
      <CardHeader className="border-b bg-muted/30">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Camera className="h-5 w-5 text-medical-teal" />
            Live Eye Tracking
          </CardTitle>
          {isTracking ? (
            <Button variant="destructive" size="sm" onClick={onStop}>
              <StopCircle className="mr-2 h-4 w-4" />
              Stop Session
            </Button>
          ) : (
            <Button
              variant="medical"
              size="sm"
              onClick={onStart}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Initializing...
                </>
              ) : (
                <>
                  <Camera className="mr-2 h-4 w-4" />
                  Start Tracking
                </>
              )}
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="relative aspect-video bg-muted">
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
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-medical-teal/10">
                <Eye className="h-10 w-10 text-medical-teal" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Ready to Monitor
              </h3>
              <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                Click &quot;Start Tracking&quot; to begin real-time eye health
                monitoring
              </p>
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 text-center">
              <Loader2 className="mb-4 h-12 w-12 animate-spin text-medical-teal" />
              <h3 className="text-lg font-semibold text-foreground">
                Loading AI Model...
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Please wait while we initialize the eye tracker
              </p>
            </div>
          )}

          {/* Error State */}
          {error && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <AlertCircle className="h-8 w-8 text-destructive" />
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                Error Starting Tracker
              </h3>
              <p className="mt-2 max-w-sm text-sm text-destructive">{error}</p>
              <Button variant="outline" size="sm" className="mt-4" onClick={onStart}>
                Try Again
              </Button>
            </div>
          )}

          {/* Tracking Indicator */}
          {isTracking && (
            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full bg-background/90 px-3 py-1.5 shadow-lg">
              <div className="h-2 w-2 animate-pulse rounded-full bg-success" />
              <span className="text-xs font-medium text-foreground">
                Tracking Active
              </span>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
