"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const EyeScene = dynamic(
  () => import("@/components/eye-scene").then((mod) => mod.EyeScene),
  { ssr: false }
);

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }),
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 gradient-soft" />
      
      {/* Grain texture overlay */}
      <div className="absolute inset-0 grain" />

      <div className="relative mx-auto max-w-6xl px-6 pt-32 pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Column - Content */}
          <motion.div
            initial="hidden"
            animate="visible"
            className="flex flex-col"
          >
            <motion.div
              custom={0}
              variants={fadeUp}
              className="mb-8 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-card/80 px-4 py-2 shadow-soft"
            >
              <Shield className="h-4 w-4 text-heal" />
              <span className="text-sm font-medium text-foreground">
                Trusted by 10,000+ users worldwide
              </span>
            </motion.div>

            <motion.h1
              custom={1}
              variants={fadeUp}
              className="text-balance text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Your eyes deserve
              <br />
              <span className="relative">
                <span className="relative z-10 text-brand">intelligent care</span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 8C50 3 150 3 198 8"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    className="text-heal/40"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              custom={2}
              variants={fadeUp}
              className="mt-6 max-w-lg text-pretty text-lg leading-relaxed text-muted-foreground"
            >
              Advanced AI monitors your eye health in real-time, detecting
              fatigue and strain before you feel it. Backed by medical research
              and built with privacy at its core.
            </motion.p>

            <motion.div custom={3} variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <Link href="/monitor">
                <Button
                  size="lg"
                  className="h-13 gap-2 rounded-xl bg-brand px-7 text-base text-primary-foreground shadow-soft hover:bg-brand-dark hover:shadow-glow transition-all duration-300"
                >
                  Start Free Monitoring
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="#how-it-works">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-13 rounded-xl px-7 text-base border-2"
                >
                  See How It Works
                </Button>
              </Link>
            </motion.div>

            {/* Trust signals */}
            <motion.div
              custom={4}
              variants={fadeUp}
              className="mt-12 flex flex-col gap-3"
            >
              {[
                "98% blink detection accuracy",
                "100% privacy - data never leaves your device",
                "Recommended by eye care professionals",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="h-5 w-5 text-heal flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{item}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - 3D Eye */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-square w-full max-w-lg mx-auto lg:max-w-none"
          >
            {/* Glow behind eye */}
            <div className="absolute inset-0 rounded-full bg-brand/10 blur-3xl animate-breathe" />
            
            {/* 3D Eye Scene */}
            <div className="relative h-full w-full">
              <EyeScene />
            </div>

            {/* Floating info cards */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -left-4 top-1/4 rounded-2xl glass p-4 shadow-soft-lg sm:left-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-heal/10">
                  <Sparkles className="h-5 w-5 text-heal" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Blink Rate</div>
                  <div className="text-lg font-semibold text-foreground">18/min</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -right-4 bottom-1/4 rounded-2xl glass p-4 shadow-soft-lg sm:right-0"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-heal/10">
                  <Shield className="h-5 w-5 text-heal" />
                </div>
                <div>
                  <div className="text-xs text-muted-foreground">Eye Health</div>
                  <div className="text-lg font-semibold text-heal">Excellent</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave separator */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
          preserveAspectRatio="none"
        >
          <path
            d="M0 50C240 90 480 100 720 80C960 60 1200 20 1440 40V100H0V50Z"
            fill="currentColor"
            className="text-background"
          />
        </svg>
      </div>
    </section>
  );
}
