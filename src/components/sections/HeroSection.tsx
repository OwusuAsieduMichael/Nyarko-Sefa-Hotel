"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { siteConfig } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { useReservation } from "@/components/reservation/ReservationContext";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const { openReservation } = useReservation();

  return (
    <section ref={ref} className="relative h-screen min-h-[700px] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
          alt="Nyarko Sefa luxury resort overlooking the Atlantic Ocean at sunset"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/70" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center"
      >
        <FadeIn delay={0.3}>
          <p className="mb-6 text-xs tracking-[0.4em] text-gold uppercase md:text-sm">
            Cape Coast, Ghana
          </p>
        </FadeIn>

        <FadeIn delay={0.5}>
          <h1 className="font-serif text-4xl leading-tight text-balance md:text-6xl lg:text-7xl xl:text-8xl">
            Where African Soul
            <br />
            <span className="text-gold">Meets Luxury</span>
          </h1>
        </FadeIn>

        <FadeIn delay={0.7}>
          <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-ivory/80 md:text-lg">
            {siteConfig.tagline}. An unforgettable sanctuary where every moment
            is crafted for those who seek the extraordinary.
          </p>
        </FadeIn>

        <FadeIn delay={0.9} className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Button onClick={() => openReservation("stay")} size="lg">
            Reserve Your Experience
          </Button>
          <Button variant="outline" href="#experience" size="lg">
            Discover More
          </Button>
        </FadeIn>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="flex flex-col items-center gap-2"
          >
            <span className="text-[10px] tracking-[0.3em] text-ivory/50 uppercase">
              Scroll
            </span>
            <div className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
