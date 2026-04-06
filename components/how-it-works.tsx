"use client";

import { motion } from "framer-motion";
import { Camera, Cpu, Activity, Bell } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Camera,
    title: "Allow camera access",
    description:
      "Grant permission for EyeGuard to use your webcam. All processing happens locally - no video is ever stored or transmitted.",
  },
  {
    number: "02",
    icon: Cpu,
    title: "AI analyzes your eyes",
    description:
      "Our AI tracks 468 facial landmarks in real-time, calculating your Eye Aspect Ratio to detect blinks and fatigue.",
  },
  {
    number: "03",
    icon: Activity,
    title: "Monitor your health",
    description:
      "View real-time blink rates, fatigue levels, and receive a comprehensive eye health score throughout your session.",
  },
  {
    number: "04",
    icon: Bell,
    title: "Get smart alerts",
    description:
      "Receive gentle reminders for breaks and instant notifications when eye strain is detected.",
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 bg-secondary/30">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-medium tracking-wide text-heal uppercase">
            Getting Started
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Start protecting your eyes in minutes
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            No signup required. No downloads. Just open your browser and start
            monitoring.
          </p>
        </motion.div>

        <div className="mt-16 relative">
          {/* Connection line - desktop only */}
          <div className="absolute top-24 left-0 right-0 hidden lg:block">
            <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-border to-transparent" />
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative"
              >
                {/* Step card */}
                <div className="rounded-2xl border border-border bg-card p-6 shadow-soft h-full">
                  {/* Number badge */}
                  <div className="relative mb-6 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand shadow-soft">
                      <step.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <span className="absolute -top-2 -right-2 flex h-7 w-7 items-center justify-center rounded-full bg-heal text-xs font-bold text-primary-foreground">
                      {step.number}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector - desktop only */}
                {i < steps.length - 1 && (
                  <div className="absolute top-24 -right-4 hidden lg:block">
                    <svg
                      className="h-4 w-8 text-border"
                      fill="none"
                      viewBox="0 0 32 16"
                    >
                      <path
                        d="M0 8h28m0 0l-6-6m6 6l-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
