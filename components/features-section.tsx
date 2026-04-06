"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Activity,
  Brain,
  Clock,
  BarChart3,
  Shield,
} from "lucide-react";

const features = [
  {
    icon: Eye,
    title: "Real-Time Detection",
    description:
      "Our AI tracks every blink with precision, monitoring your eye patterns to identify early signs of strain.",
    gradient: "from-brand to-heal",
  },
  {
    icon: Activity,
    title: "Smart Analytics",
    description:
      "Get detailed insights into your eye health over time. Understand patterns and make informed decisions.",
    gradient: "from-heal to-calm",
  },
  {
    icon: Brain,
    title: "AI-Powered Insights",
    description:
      "Machine learning models trained on medical data predict fatigue levels before you feel the symptoms.",
    gradient: "from-calm to-brand",
  },
  {
    icon: Clock,
    title: "Break Reminders",
    description:
      "Gentle notifications remind you to follow the 20-20-20 rule, protecting your long-term vision.",
    gradient: "from-brand to-heal",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description:
      "Watch your eye health improve over time with comprehensive dashboards and weekly reports.",
    gradient: "from-heal to-calm",
  },
  {
    icon: Shield,
    title: "Complete Privacy",
    description:
      "All processing happens locally on your device. Your data never leaves your computer.",
    gradient: "from-calm to-brand",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="text-sm font-medium tracking-wide text-heal uppercase">
            Why EyeGuard
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Built with care for your vision
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Every feature is designed with one goal: protecting your eyes so you
            can focus on what matters most.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group relative rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-brand/20 hover:shadow-soft-lg"
            >
              {/* Icon with gradient background */}
              <div
                className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${feature.gradient} shadow-soft`}
              >
                <feature.icon className="h-6 w-6 text-primary-foreground" />
              </div>

              <h3 className="text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>

              {/* Subtle hover indicator */}
              <div className="absolute bottom-6 right-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <svg
                  className="h-5 w-5 text-brand"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
