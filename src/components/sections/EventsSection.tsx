"use client";

import Image from "next/image";
import { events } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";
import { useReservation } from "@/components/reservation/ReservationContext";

export function EventsSection() {
  const { openReservation } = useReservation();

  return (
    <section id="events" className="section-padding bg-charcoal">
      <div className="container-luxury">
        <FadeIn className="mb-16 md:mb-24">
          <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
            Celebrations & Gatherings
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Moments Worth Remembering
          </h2>
          <p className="mt-6 max-w-2xl text-ivory/60">
            From intimate vows exchanged at sunset to corporate retreats that inspire,
            our events team transforms visions into extraordinary realities.
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-8 lg:grid-cols-3">
          {events.map((event) => (
            <StaggerItem key={event.title}>
              <article className="group flex h-full flex-col">
                <div className="relative mb-6 aspect-[4/3] overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    className="object-cover luxury-transition group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-charcoal/20 luxury-transition group-hover:bg-charcoal/10" />
                </div>
                <h3 className="mb-3 font-serif text-xl md:text-2xl">{event.title}</h3>
                <p className="mb-6 flex-1 text-sm leading-relaxed text-ivory/60">
                  {event.description}
                </p>
                <button
                  onClick={() => openReservation("event")}
                  className="self-start text-xs tracking-[0.2em] text-gold uppercase luxury-transition hover:text-gold-light"
                >
                  {event.cta} →
                </button>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
