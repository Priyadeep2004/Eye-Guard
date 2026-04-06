import { Eye, Users, Clock, Shield } from "lucide-react";

const stats = [
  {
    icon: Eye,
    value: "1M+",
    label: "Blinks Tracked",
    description: "Accurate real-time detection",
  },
  {
    icon: Users,
    value: "10K+",
    label: "Active Users",
    description: "Protecting their vision daily",
  },
  {
    icon: Clock,
    value: "500K+",
    label: "Hours Monitored",
    description: "Of productive screen time",
  },
  {
    icon: Shield,
    value: "98%",
    label: "Accuracy Rate",
    description: "Medical-grade precision",
  },
];

export function StatsSection() {
  return (
    <section className="border-y bg-muted/30 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-medical-teal/10">
                <stat.icon className="h-7 w-7 text-medical-teal" />
              </div>
              <div className="text-3xl font-bold text-foreground sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm font-medium text-foreground">
                {stat.label}
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
