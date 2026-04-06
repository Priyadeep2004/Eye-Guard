"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    quote:
      "As a developer who spends 10+ hours daily coding, EyeGuard has been a game-changer. My eye strain headaches have virtually disappeared.",
    author: "Sarah Chen",
    role: "Senior Software Engineer",
    company: "Tech Startup",
    rating: 5,
  },
  {
    quote:
      "I recommend EyeGuard to all my patients who work with screens. The 20-20-20 reminders alone make it invaluable for preventing digital eye strain.",
    author: "Dr. Michael Roberts",
    role: "Optometrist",
    company: "Vision Care Associates",
    rating: 5,
  },
  {
    quote:
      "The real-time blink tracking helped me realize I was barely blinking while focused on work. Now I&apos;m much more aware of my eye health.",
    author: "Emma Thompson",
    role: "Product Designer",
    company: "Design Agency",
    rating: 5,
  },
];

export function TestimonialsSection() {
  return (
    <section className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="text-sm font-medium tracking-wide text-heal uppercase">
            Testimonials
          </span>
          <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Trusted by professionals worldwide
          </h2>
          <p className="mt-4 text-pretty text-lg text-muted-foreground">
            Join thousands of users who have transformed their relationship with
            screen time.
          </p>
        </motion.div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-soft"
            >
              {/* Rating */}
              <div className="mb-4 flex gap-1">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star
                    key={j}
                    className="h-4 w-4 fill-warning text-warning"
                  />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-foreground leading-relaxed">
                &quot;{testimonial.quote}&quot;
              </blockquote>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-primary-foreground">
                  {testimonial.author
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <div>
                  <div className="font-medium text-foreground">
                    {testimonial.author}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
