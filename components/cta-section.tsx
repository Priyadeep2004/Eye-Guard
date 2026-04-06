"use client";

import Link from "next/link";
import { ArrowRight, Shield, Clock, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function CTASection() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-brand" />
      
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 h-64 w-64 rounded-full border border-white/20" />
        <div className="absolute bottom-10 right-10 h-96 w-96 rounded-full border border-white/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[600px] w-[600px] rounded-full border border-white/10" />
      </div>

      <div className="relative mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-balance text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl lg:text-5xl">
            Your eyes work hard for you.
            <br />
            Return the favor.
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg text-primary-foreground/80">
            Start monitoring your eye health today. No signup, no downloads,
            completely free. Just open your browser and protect your vision.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/monitor">
              <Button
                size="lg"
                className="h-13 gap-2 rounded-xl bg-white px-8 text-base text-brand shadow-soft-lg hover:bg-white/90 transition-all duration-300"
              >
                Start Free Monitoring
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href="/analytics">
              <Button
                variant="outline"
                size="lg"
                className="h-13 rounded-xl border-2 border-white/30 bg-transparent px-8 text-base text-primary-foreground hover:bg-white/10 hover:text-primary-foreground transition-all duration-300"
              >
                View Demo
              </Button>
            </Link>
          </div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-12 flex flex-wrap justify-center gap-8"
          >
            {[
              { icon: Shield, text: "No signup required" },
              { icon: Clock, text: "Setup in 30 seconds" },
              { icon: Eye, text: "100% privacy focused" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-2 text-sm text-primary-foreground/80"
              >
                <item.icon className="h-4 w-4" />
                <span>{item.text}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
