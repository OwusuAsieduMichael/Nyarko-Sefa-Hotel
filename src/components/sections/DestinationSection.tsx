"use client";

import Image from "next/image";
import { destinations } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function DestinationSection() {
  return (
    <section id="destination" className="section-padding bg-forest text-ivory">
      <div className="container-luxury">
        <div className="editorial-grid items-end">
          <FadeIn className="col-span-12 mb-12 lg:col-span-5 lg:mb-0">
            <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
              Beyond the Resort
            </p>
            <h2 className="mb-6 font-serif text-3xl md:text-4xl lg:text-5xl">
              Discover Ghana&apos;s
              <br />
              Hidden Treasures
            </h2>
            <p className="leading-relaxed text-ivory/70">
              Nyarko Sefa is your gateway to one of Africa&apos;s most culturally rich
              regions. Our concierge curates bespoke journeys that reveal the soul of
              Ghana — from ancient castles to rainforest canopies.
            </p>
          </FadeIn>

          <FadeIn delay={0.2} className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1489392191049-f10f79a24c4b?w=1200&q=80"
                alt="Ghana coastline and cultural landscape"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>
        </div>

        <StaggerContainer className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {destinations.map((dest) => (
            <StaggerItem key={dest.name}>
              <div className="group">
                <div className="relative mb-4 aspect-square overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover luxury-transition group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <div className="flex items-baseline justify-between">
                  <h3 className="font-serif text-lg">{dest.name}</h3>
                  <span className="text-xs tracking-[0.15em] text-gold">{dest.distance}</span>
                </div>
                <p className="mt-2 text-sm text-ivory/60">{dest.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
