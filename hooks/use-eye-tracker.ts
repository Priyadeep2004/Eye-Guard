"use client";

import { useState, useRef, useCallback, useEffect } from "react";

// Eye landmark indices for MediaPipe Face Mesh
const LEFT_EYE = [362, 385, 387, 263, 373, 380];
const RIGHT_EYE = [33, 160, 158, 133, 153, 144];

interface Landmark {
  x: number;
  y: number;
  z?: number;
}

interface EyeTrackerState {
  isTracking: boolean;
  isLoading: boolean;
  error: string | null;
  blinkCount: number;
  blinkRate: number;
  earValue: number;
  sessionDuration: number;
  healthScore: number;
  fatigueLevel: "low" | "medium" | "high";
  breakTimeRemaining: number;
}

const EAR_THRESHOLD = 0.21;
const BLINK_CONSEC_FRAMES = 2;
const BREAK_INTERVAL = 20 * 60; // 20 minutes in seconds

function distance(p1: Landmark, p2: Landmark): number {
  if (!p1 || !p2) return 0;
  return Math.sqrt(
    Math.pow(p2.x - p1.x, 2) +
      Math.pow(p2.y - p1.y, 2) +
      Math.pow((p2.z || 0) - (p1.z || 0), 2)
  );
}

function calculateEAR(landmarks: Landmark[], eyeIndices: number[]): number {
  try {
    const p1 = landmarks[eyeIndices[0]];
    const p2 = landmarks[eyeIndices[1]];
    const p3 = landmarks[eyeIndices[2]];
    const p4 = landmarks[eyeIndices[3]];
    const p5 = landmarks[eyeIndices[4]];
    const p6 = landmarks[eyeIndices[5]];

    const vertical1 = distance(p2, p6);
    const vertical2 = distance(p3, p5);
    const horizontal = distance(p1, p4);

    if (horizontal === 0) return 0.3;
    return (vertical1 + vertical2) / (2 * horizontal);
  } catch {
    return 0.3;
  }
}

export function useEyeTracker() {
  const [state, setState] = useState<EyeTrackerState>({
    isTracking: false,
    isLoading: false,
    error: null,
    blinkCount: 0,
    blinkRate: 0,
    earValue: 0,
    sessionDuration: 0,
    healthScore: 100,
    fatigueLevel: "low",
    breakTimeRemaining: BREAK_INTERVAL,
  });

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const faceLandmarkerRef = useRef<any>(null);
  const animationFrameRef = useRef<number | null>(null);
  const sessionStartRef = useRef<number | null>(null);
  const prevEyeStateRef = useRef<"open" | "closed">("open");
  const closedFrameCountRef = useRef(0);
  const blinkCountRef = useRef(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const updateHealthMetrics = useCallback(() => {
    if (!sessionStartRef.current) return;

    const elapsed = Math.floor((Date.now() - sessionStartRef.current) / 1000);
    const minutes = elapsed / 60;
    const rate = minutes > 0.1 ? blinkCountRef.current / minutes : 0;

    // Calculate health score (optimal blink rate is 15-20/min)
    let healthScore = 100;
    if (rate < 10) healthScore = Math.max(50, 100 - (10 - rate) * 5);
    else if (rate > 25) healthScore = Math.max(60, 100 - (rate - 25) * 3);

    // Determine fatigue level
    let fatigueLevel: "low" | "medium" | "high" = "low";
    if (rate < 12 || elapsed > 60 * 60) fatigueLevel = "high";
    else if (rate < 15 || elapsed > 30 * 60) fatigueLevel = "medium";

    // Break time calculation
    const breakTimeRemaining = Math.max(0, BREAK_INTERVAL - (elapsed % BREAK_INTERVAL));

    setState((prev) => ({
      ...prev,
      sessionDuration: elapsed,
      blinkRate: Math.round(rate * 10) / 10,
      healthScore: Math.round(healthScore),
      fatigueLevel,
      breakTimeRemaining,
    }));
  }, []);

  const detectFrame = useCallback(() => {
    if (!faceLandmarkerRef.current || !videoRef.current || !canvasRef.current) {
      return;
    }

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    if (video.readyState < 2 || !ctx) {
      animationFrameRef.current = requestAnimationFrame(detectFrame);
      return;
    }

    try {
      const results = faceLandmarkerRef.current.detectForVideo(
        video,
        performance.now()
      );

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (results?.faceLandmarks?.length > 0) {
        const landmarks = results.faceLandmarks[0];

        const leftEAR = calculateEAR(landmarks, LEFT_EYE);
        const rightEAR = calculateEAR(landmarks, RIGHT_EYE);
        const avgEAR = (leftEAR + rightEAR) / 2;

        setState((prev) => ({ ...prev, earValue: Math.round(avgEAR * 1000) / 1000 }));

        // Blink detection
        const isClosed = avgEAR < EAR_THRESHOLD;

        if (isClosed) {
          closedFrameCountRef.current++;
        } else {
          if (
            prevEyeStateRef.current === "closed" &&
            closedFrameCountRef.current >= BLINK_CONSEC_FRAMES
          ) {
            blinkCountRef.current++;
            setState((prev) => ({ ...prev, blinkCount: blinkCountRef.current }));
          }
          closedFrameCountRef.current = 0;
        }

        prevEyeStateRef.current = isClosed ? "closed" : "open";

        // Draw eye landmarks
        ctx.fillStyle = "#14b8a6";
        ctx.strokeStyle = "#14b8a6";
        ctx.lineWidth = 2;

        const drawEye = (indices: number[]) => {
          ctx.beginPath();
          indices.forEach((idx, i) => {
            const x = landmarks[idx].x * canvas.width;
            const y = landmarks[idx].y * canvas.height;
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
            ctx.fillRect(x - 2, y - 2, 4, 4);
          });
          ctx.closePath();
          ctx.stroke();
        };

        drawEye(LEFT_EYE);
        drawEye(RIGHT_EYE);
      }

      animationFrameRef.current = requestAnimationFrame(detectFrame);
    } catch (error) {
      console.error("Detection error:", error);
      animationFrameRef.current = requestAnimationFrame(detectFrame);
    }
  }, []);

  const startTracking = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      // Get camera stream
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "user", width: { ideal: 640 }, height: { ideal: 480 } },
      });
      streamRef.current = stream;

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await new Promise<void>((resolve, reject) => {
          if (!videoRef.current) return reject(new Error("Video element not found"));
          videoRef.current.onloadedmetadata = () => resolve();
          videoRef.current.onerror = () => reject(new Error("Video load error"));
          setTimeout(() => reject(new Error("Video load timeout")), 10000);
        });
        await videoRef.current.play();
      }

      // Setup canvas
      if (canvasRef.current && videoRef.current) {
        canvasRef.current.width = videoRef.current.videoWidth || 640;
        canvasRef.current.height = videoRef.current.videoHeight || 480;
      }

      // Initialize MediaPipe
      const { FaceLandmarker, FilesetResolver } = await import(
        "@mediapipe/tasks-vision"
      );

      const filesetResolver = await FilesetResolver.forVisionTasks(
        "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.8/wasm"
      );

      faceLandmarkerRef.current = await FaceLandmarker.createFromOptions(
        filesetResolver,
        {
          baseOptions: {
            modelAssetPath:
              "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
            delegate: "GPU",
          },
          runningMode: "VIDEO",
          numFaces: 1,
          minFaceDetectionConfidence: 0.5,
          minFacePresenceConfidence: 0.5,
          minTrackingConfidence: 0.5,
        }
      );

      sessionStartRef.current = Date.now();
      blinkCountRef.current = 0;

      // Start detection loop
      detectFrame();

      // Start timer for metrics update
      timerRef.current = setInterval(updateHealthMetrics, 1000);

      setState((prev) => ({
        ...prev,
        isTracking: true,
        isLoading: false,
        blinkCount: 0,
        blinkRate: 0,
        sessionDuration: 0,
        healthScore: 100,
        fatigueLevel: "low",
        breakTimeRemaining: BREAK_INTERVAL,
      }));
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : "Failed to start tracking",
      }));
    }
  }, [detectFrame, updateHealthMetrics]);

  const stopTracking = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (faceLandmarkerRef.current) {
      try {
        faceLandmarkerRef.current.close();
      } catch (e) {
        console.warn("Error closing FaceLandmarker:", e);
      }
      faceLandmarkerRef.current = null;
    }

    setState((prev) => ({ ...prev, isTracking: false }));
  }, []);

  useEffect(() => {
    return () => {
      stopTracking();
    };
  }, [stopTracking]);

  return {
    ...state,
    videoRef,
    canvasRef,
    startTracking,
    stopTracking,
  };
}
