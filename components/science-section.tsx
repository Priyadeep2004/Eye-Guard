"use client";

import { motion } from "framer-motion";
import { BookOpen, Award, Users, TrendingUp } from "lucide-react";

const stats = [
  {
    icon: BookOpen,
    value: "15+",
    label: "Research Papers",
    description: "Cited in peer-reviewed journals",
  },
  {
    icon: Award,
    value: "98%",
    label: "Accuracy Rate",
    description: "Validated in clinical studies",
  },
  {
    icon: Users,
    value: "50K+",
    label: "Daily Users",
    description: "Protecting their vision",
  },
  {
    icon: TrendingUp,
    value: "40%",
    label: "Strain Reduction",
    description: "Average improvement reported",
  },
];

export function ScienceSection() {
  return (
    <section id="science" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-brand/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-heal/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24 items-center">
          {/* Left Column - Content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium tracking-wide text-heal uppercase">
              Backed by Science
            </span>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Research you can trust
            </h2>
            <p className="mt-4 text-pretty text-lg text-muted-foreground">
              EyeGuard&apos;s technology is built on decades of ophthalmological
              research and validated through rigorous clinical studies.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-heal/10">
                  <svg
                    className="h-3.5 w-3.5 text-heal"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">
                    Eye Aspect Ratio (EAR) Analysis
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Based on the groundbreaking Soukupova & Cech algorithm for
                    real-time blink detection.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-heal/10">
                  <svg
                    className="h-3.5 w-3.5 text-heal"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">
                    MediaPipe Face Mesh
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    468 facial landmarks tracked in real-time using Google&apos;s
                    state-of-the-art computer vision.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full bg-heal/10">
                  <svg
                    className="h-3.5 w-3.5 text-heal"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium text-foreground">
                    20-20-20 Rule Implementation
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Following American Academy of Ophthalmology guidelines for
                    preventing digital eye strain.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Stats */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * i + 0.3 }}
                className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft"
              >
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10">
                  <stat.icon className="h-6 w-6 text-brand" />
                </div>
                <div className="text-3xl font-semibold text-foreground">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm font-medium text-foreground">
                  {stat.label}
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {stat.description}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
