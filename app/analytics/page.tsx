"use client";

import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { AnalyticsOverview } from "@/components/analytics-overview";
import { BlinkChart } from "@/components/blink-chart";
import { SessionChart } from "@/components/session-chart";
import { HealthRecommendations } from "@/components/health-recommendations";
import { QuickActions } from "@/components/quick-actions";

export default function AnalyticsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1 py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">
              Health Analytics
            </h1>
            <p className="mt-2 text-muted-foreground">
              Comprehensive insights into your eye health patterns and trends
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
