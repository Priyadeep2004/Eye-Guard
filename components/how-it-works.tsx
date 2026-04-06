import { Camera, Cpu, BarChart, Bell } from "lucide-react";

const steps = [
  {
    step: "01",
    icon: Camera,
    title: "Enable Camera",
    description:
      "Grant camera access for real-time eye tracking. All processing happens locally on your device.",
  },
  {
    step: "02",
    icon: Cpu,
    title: "AI Analysis",
    description:
      "MediaPipe Face Mesh detects 468 facial landmarks and calculates Eye Aspect Ratio in real-time.",
  },
  {
    step: "03",
    icon: BarChart,
    title: "Health Monitoring",
    description:
      "Track blink rate, detect fatigue levels, and receive a comprehensive eye health score.",
  },
  {
    step: "04",
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Get timely reminders for breaks and instant alerts when eye strain is detected.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-balance text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            How EyeGuard Protects Your Vision
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Simple setup, powerful protection. Start monitoring your eye health
            in seconds.
          </p>
        </div>

        <div className="mt-16">
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-1/2 top-0 hidden h-full w-0.5 -translate-x-1/2 bg-gradient-to-b from-medical-teal via-medical-blue to-success lg:block" />

            <div className="grid gap-8 lg:gap-0">
              {steps.map((item, index) => (
                <div
                  key={item.step}
                  className={`relative flex items-center gap-8 lg:gap-16 ${
                    index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div
                    className={`flex-1 ${
                      index % 2 === 0 ? "lg:text-right" : "lg:text-left"
                    }`}
                  >
                    <div
                      className={`inline-flex items-center gap-4 ${
                        index % 2 === 0
                          ? "flex-row lg:flex-row-reverse"
                          : "flex-row"
                      }`}
                    >
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-medical-teal/10">
                        <item.icon className="h-6 w-6 text-medical-teal" />
                      </div>
                      <div>
                        <div className="text-sm font-medium text-medical-teal">
                          Step {item.step}
                        </div>
                        <h3 className="text-xl font-bold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                    </div>
                    <p className="mt-4 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  {/* Center Circle */}
                  <div className="relative z-10 hidden lg:block">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border-4 border-background bg-medical-teal text-xl font-bold text-white shadow-lg">
                      {item.step}
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden flex-1 lg:block" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
