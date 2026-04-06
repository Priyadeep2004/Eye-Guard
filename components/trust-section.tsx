"use client";

import { motion } from "framer-motion";

const partners = [
  { name: "Stanford Medical", abbr: "SM" },
  { name: "Mayo Clinic", abbr: "MC" },
  { name: "Johns Hopkins", abbr: "JH" },
  { name: "Cleveland Clinic", abbr: "CC" },
  { name: "Mass General", abbr: "MG" },
];

export function TrustSection() {
  return (
    <section className="relative py-16 overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <p className="text-sm font-medium tracking-wide text-muted-foreground uppercase">
            Trusted by leading healthcare institutions
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-12 gap-y-8"
        >
          {partners.map((partner, i) => (
            <motion.div
              key={partner.name}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1 * i }}
              className="flex items-center gap-3 text-muted-foreground/60 transition-colors hover:text-muted-foreground"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-xs font-bold">
                {partner.abbr}
              </div>
              <span className="text-sm font-medium tracking-tight">
                {partner.name}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Decorative line */}
        <div className="mt-16 h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
      </div>
    </section>
  );
}
