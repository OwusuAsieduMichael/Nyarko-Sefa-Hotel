"use client";

import Image from "next/image";
import { diningHighlights, chef } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { useReservation } from "@/components/reservation/ReservationContext";

export function DiningSection() {
  const { openReservation } = useReservation();

  return (
    <section id="dining" className="section-padding bg-ivory text-charcoal">
      <div className="container-luxury">
        <FadeIn className="mb-16 text-center md:mb-24">
          <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
            Culinary Journey
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            A Feast for the Senses
          </h2>
        </FadeIn>

        <div className="editorial-grid mb-20 items-center">
          <FadeIn className="col-span-12 lg:col-span-5">
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={chef.image}
                alt={chef.name}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.2} className="col-span-12 mt-10 lg:col-span-6 lg:col-start-7 lg:mt-0">
            <p className="mb-2 text-xs tracking-[0.2em] text-gold uppercase">
              {chef.title}
            </p>
            <h3 className="mb-6 font-serif text-2xl md:text-3xl">{chef.name}</h3>
            <blockquote className="mb-8 border-l-2 border-gold pl-6 font-serif text-xl leading-relaxed italic md:text-2xl">
              &ldquo;{chef.quote}&rdquo;
            </blockquote>
            <Button variant="secondary" onClick={() => openReservation("dining")}>
              Reserve a Table
            </Button>
          </FadeIn>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {diningHighlights.map((venue, index) => (
            <FadeIn key={venue.name} delay={index * 0.15}>
              <div className="group">
                <div className="relative mb-6 aspect-[16/10] overflow-hidden">
                  <Image
                    src={venue.image}
                    alt={venue.name}
                    fill
                    className="object-cover luxury-transition group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <p className="mb-2 text-xs tracking-[0.2em] text-gold uppercase">
                  {venue.role}
                </p>
                <h3 className="mb-3 font-serif text-xl md:text-2xl">{venue.name}</h3>
                <p className="text-sm leading-relaxed text-charcoal/60">
                  {venue.description}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
