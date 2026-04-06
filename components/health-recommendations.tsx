"use client";

import { Lightbulb, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const recommendations = [
  {
    id: 1,
    title: "Maintain Your Current Blink Rate",
    description:
      "Your average blink rate of 17.2/min is within the optimal range of 15-20 blinks per minute. Keep up the great work!",
    status: "achieved",
  },
  {
    id: 2,
    title: "Take Regular Breaks",
    description:
      "Consider using the 20-20-20 rule more consistently. Every 20 minutes, look at something 20 feet away for 20 seconds.",
    status: "suggestion",
  },
  {
    id: 3,
    title: "Monitor Screen Brightness",
    description:
      "Adjust your screen brightness to match your environment. A screen that's too bright or too dim can increase eye strain.",
    status: "suggestion",
  },
  {
    id: 4,
    title: "Stay Hydrated",
    description:
      "Drinking enough water helps maintain proper tear production and prevents dry eyes during long screen sessions.",
    status: "suggestion",
  },
  {
    id: 5,
    title: "Position Your Screen Correctly",
    description:
      "Keep your screen at arm's length (about 20-26 inches) and position the top of the screen at or slightly below eye level.",
    status: "suggestion",
  },
];

export function HealthRecommendations() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Lightbulb className="h-5 w-5 text-warning" />
          Health Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recommendations.map((rec) => (
            <div
              key={rec.id}
              className={`rounded-lg border p-4 ${
                rec.status === "achieved"
                  ? "border-success/30 bg-success/5"
                  : "border-medical-blue/30 bg-medical-blue/5"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                    rec.status === "achieved"
                      ? "bg-success/20 text-success"
                      : "bg-medical-blue/20 text-medical-blue"
                  }`}
                >
                  {rec.status === "achieved" ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <Lightbulb className="h-3 w-3" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{rec.title}</h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {rec.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
