import {
  Eye,
  Activity,
  Clock,
  Shield,
  BarChart3,
  Bell,
  Brain,
  Download,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Eye,
    title: "Real-Time Blink Detection",
    description:
      "Advanced MediaPipe AI tracks your blinks with 98% accuracy at 30 FPS. Detects micro-expressions and eye movements.",
    color: "bg-medical-teal/10 text-medical-teal",
  },
  {
    icon: Activity,
    title: "Eye Aspect Ratio Analysis",
    description:
      "Continuous EAR monitoring using 468 facial landmarks. Precise measurements for accurate fatigue detection.",
    color: "bg-medical-blue/10 text-medical-blue",
  },
  {
    icon: Brain,
    title: "AI Fatigue Prediction",
    description:
      "Machine learning model classifies fatigue into 4 levels: Normal, Mild, Moderate, and Severe with instant alerts.",
    color: "bg-success/10 text-success",
  },
  {
    icon: Clock,
    title: "20-20-20 Rule Reminders",
    description:
      "Smart break reminders help you follow the 20-20-20 rule. Look at something 20 feet away for 20 seconds every 20 minutes.",
    color: "bg-warning/10 text-warning",
  },
  {
    icon: BarChart3,
    title: "Health Analytics Dashboard",
    description:
      "Comprehensive wellness scores, trend analysis, and personalized insights based on your eye health patterns.",
    color: "bg-medical-teal/10 text-medical-teal",
  },
  {
    icon: Bell,
    title: "Multi-Level Alerts",
    description:
      "Browser notifications, sound alerts, and visual indicators keep you informed about your eye health status.",
    color: "bg-destructive/10 text-destructive",
  },
  {
    icon: Shield,
    title: "Privacy First",
    description:
      "All processing happens locally in your browser. Your camera feed never leaves your device. Zero data collection.",
    color: "bg-medical-blue/10 text-medical-blue",
  },
  {
    icon: Download,
    title: "Export Reports",
    description:
      "Generate professional PDF reports, export data as CSV or JSON for healthcare professionals or personal records.",
    color: "bg-success/10 text-success",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-medical-teal/30 bg-medical-teal-light px-4 py-1.5">
            <Activity className="h-4 w-4 text-medical-teal" />
            <span className="text-sm font-medium text-medical-teal">
              Advanced Features
            </span>
          </div>
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Clinical-Grade Eye Health Monitoring
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Powered by the same computer vision technology used in medical
            research, now available for everyday eye care.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="group transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <CardHeader>
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${feature.color}`}
                >
                  <feature.icon className="h-6 w-6" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
