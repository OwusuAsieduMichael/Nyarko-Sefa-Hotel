"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { testimonials } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  return (
    <section className="section-padding bg-ivory text-charcoal">
      <div className="container-luxury">
        <FadeIn className="mb-16 text-center">
          <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
            Guest Stories
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Voices of Discovery
          </h2>
        </FadeIn>

        <FadeIn>
          <div className="relative mx-auto max-w-4xl">
            <div className="mb-8 flex justify-center gap-1">
              {Array.from({ length: testimonials[active].rating }).map((_, i) => (
                <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#c4a35a">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.blockquote
                key={active}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="text-center"
              >
                <p className="mb-10 font-serif text-xl leading-relaxed italic md:text-2xl lg:text-3xl">
                  &ldquo;{testimonials[active].quote}&rdquo;
                </p>
                <footer>
                  <cite className="not-italic">
                    <p className="font-medium">{testimonials[active].author}</p>
                    <p className="mt-1 text-sm text-charcoal/50">
                      {testimonials[active].location} · {testimonials[active].occasion}
                    </p>
                  </cite>
                </footer>
              </motion.blockquote>
            </AnimatePresence>

            <div className="mt-12 flex items-center justify-center gap-4">
              <button
                onClick={() =>
                  setActive((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1))
                }
                className="flex h-12 w-12 items-center justify-center border border-charcoal/20 luxury-transition hover:border-gold hover:text-gold"
                aria-label="Previous testimonial"
              >
                ←
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActive(i)}
                    className={`h-1.5 luxury-transition ${
                      i === active ? "w-8 bg-gold" : "w-1.5 bg-charcoal/20"
                    }`}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
              <button
                onClick={() =>
                  setActive((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1))
                }
                className="flex h-12 w-12 items-center justify-center border border-charcoal/20 luxury-transition hover:border-gold hover:text-gold"
                aria-label="Next testimonial"
              >
                →
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
