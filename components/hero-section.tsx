"use client";

import Link from "next/link";
import { ArrowRight, Shield, Activity, Eye, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-medical-teal-light to-background pb-20 pt-16 sm:pb-32 sm:pt-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <svg
          className="h-full w-full"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="1" cy="1" r="0.5" fill="currentColor" className="text-medical-teal/20" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Column - Content */}
          <div className="flex flex-col justify-center">
            <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-medical-teal/30 bg-medical-teal-light px-4 py-1.5">
              <Shield className="h-4 w-4 text-medical-teal" />
              <span className="text-sm font-medium text-medical-teal">
                Medical-Grade Eye Protection
              </span>
            </div>

            <h1 className="text-balance text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Protect Your Vision with{" "}
              <span className="text-medical-teal">AI-Powered</span> Eye Health
              Monitoring
            </h1>

            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl">
              Real-time blink detection, fatigue analysis, and personalized
              recommendations powered by advanced computer vision. Prevent eye
              strain before it happens.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/monitor">
                <Button variant="medical" size="lg" className="gap-2">
                  Start Free Monitoring
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#features">
                <Button variant="outline" size="lg">
                  Learn More
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <div className="text-2xl font-bold text-foreground">98%</div>
                <div className="text-sm text-muted-foreground">
                  Detection Accuracy
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">30 FPS</div>
                <div className="text-sm text-muted-foreground">
                  Real-time Processing
                </div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">100%</div>
                <div className="text-sm text-muted-foreground">
                  Privacy Focused
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Visual */}
          <div className="relative flex items-center justify-center">
            <div className="relative">
              {/* Main Eye Visual */}
              <div className="relative h-64 w-64 sm:h-80 sm:w-80">
                <div className="absolute inset-0 animate-pulse rounded-full bg-medical-teal/10" />
                <div className="absolute inset-4 rounded-full bg-medical-teal/20" />
                <div className="absolute inset-8 rounded-full bg-medical-teal/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative flex h-40 w-40 items-center justify-center rounded-full bg-gradient-to-br from-medical-teal to-medical-blue shadow-2xl sm:h-52 sm:w-52">
                    <Eye className="h-20 w-20 text-white sm:h-28 sm:w-28" />
                    {/* Pulse Ring */}
                    <div className="absolute inset-0 animate-ping rounded-full bg-medical-teal/20" style={{ animationDuration: '2s' }} />
                  </div>
                </div>
              </div>

              {/* Floating Stats Cards */}
              <div className="absolute -left-8 top-4 rounded-xl bg-card p-4 shadow-lg sm:-left-16">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-success/10">
                    <Activity className="h-5 w-5 text-success" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">
                      Blink Rate
                    </div>
                    <div className="text-lg font-bold">18/min</div>
                  </div>
                </div>
              </div>

              <div className="absolute -right-8 bottom-4 rounded-xl bg-card p-4 shadow-lg sm:-right-16">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-medical-teal/10">
                    <Heart className="h-5 w-5 text-medical-teal" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground">
                      Eye Health
                    </div>
                    <div className="text-lg font-bold text-success">
                      Excellent
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
