"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnalyticsOverview } from "@/components/analytics-overview";
import { BlinkChart } from "@/components/blink-chart";
import { SessionChart } from "@/components/session-chart";
import { HealthRecommendations } from "@/components/health-recommendations";
import { QuickActions } from "@/components/quick-actions";
import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 pt-28 pb-12">
        <div className="mx-auto max-w-6xl px-6">
          {/* Page Header */}
          <div className="mb-10">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 shadow-soft">
              <BarChart3 className="h-4 w-4 text-brand" />
              <span className="text-sm font-medium text-foreground">
                Analytics Dashboard
              </span>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Health Analytics
            </h1>
            <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
              Comprehensive insights into your eye health patterns and trends
              over time.
            </p>
          </div>

          {/* Overview Stats */}
          <AnalyticsOverview />

          {/* Charts Section */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <BlinkChart />
            <SessionChart />
          </div>

          {/* Recommendations & Actions */}
          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <HealthRecommendations />
            </div>
            <QuickActions />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
