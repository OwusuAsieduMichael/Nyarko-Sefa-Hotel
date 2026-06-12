"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-padding bg-charcoal">
      <div className="container-luxury">
        <div className="editorial-grid items-center">
          <div className="col-span-12 lg:col-span-5">
            <FadeIn>
              <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
                The Experience
              </p>
              <h2 className="mb-6 font-serif text-3xl leading-snug md:text-4xl lg:text-5xl">
                A Sanctuary Born from
                <span className="text-gold"> Heritage</span>
              </h2>
              <div className="gold-line mb-8" />
              <p className="mb-6 text-base leading-relaxed text-ivory/70 md:text-lg">
                Perched on Ghana&apos;s pristine Atlantic coastline, Nyarko Sefa is more than
                a destination — it is a living testament to African elegance. Here, ancient
                traditions whisper through contemporary design, and every corridor leads to
                a moment of wonder.
              </p>
              <p className="text-base leading-relaxed text-ivory/70 md:text-lg">
                We invite discerning travellers to discover a place where the warmth of
                Ghanaian hospitality meets the refined standards of the world&apos;s most
                prestigious resorts. This is not accommodation. This is transformation.
              </p>
            </FadeIn>
          </div>

          <div className="col-span-12 mt-12 lg:col-span-6 lg:col-start-7 lg:mt-0">
            <FadeIn delay={0.2} direction="left">
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800&q=80"
                  alt="Luxury hotel interior with African-inspired design elements"
                  fill
                  className="object-cover luxury-transition hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </FadeIn>
            <FadeIn delay={0.4} className="relative -mt-20 ml-auto mr-0 w-2/3 md:-mt-32 md:w-1/2">
              <div className="relative aspect-square overflow-hidden border-8 border-charcoal">
                <Image
                  src="https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=600&q=80"
                  alt="Guest enjoying sunset views from the resort terrace"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 66vw, 33vw"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
