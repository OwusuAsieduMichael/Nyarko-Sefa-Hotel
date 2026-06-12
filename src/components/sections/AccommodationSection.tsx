"use client";

import Image from "next/image";
import { accommodations } from "@/lib/data";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { useReservation } from "@/components/reservation/ReservationContext";

export function AccommodationSection() {
  const { openReservation } = useReservation();

  return (
    <section id="accommodation" className="bg-charcoal">
      <div className="section-padding container-luxury">
        <FadeIn className="mb-16 md:mb-24">
          <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
            Accommodations
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Sanctuaries of Serenity
          </h2>
          <p className="mt-6 max-w-2xl text-ivory/60">
            Each residence is a private world — designed not merely for rest, but for
            the art of living beautifully.
          </p>
        </FadeIn>
      </div>

      <div className="space-y-0">
        {accommodations.map((room, index) => (
          <FadeIn key={room.name} delay={index * 0.1}>
            <div
              className={`flex flex-col ${
                index % 2 === 1 ? "lg:flex-row-reverse" : "lg:flex-row"
              }`}
            >
              <div className="relative aspect-[4/3] w-full lg:aspect-auto lg:w-3/5">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
              </div>
              <div className="flex w-full flex-col justify-center bg-charcoal-light px-6 py-16 md:px-12 lg:w-2/5 lg:px-16 lg:py-24">
                <p className="mb-3 text-xs tracking-[0.2em] text-gold uppercase">
                  {room.feature} · {room.size}
                </p>
                <h3 className="mb-2 font-serif text-2xl md:text-3xl lg:text-4xl">
                  {room.name}
                </h3>
                <p className="mb-6 font-serif text-lg text-gold/80 italic">
                  {room.tagline}
                </p>
                <p className="mb-8 leading-relaxed text-ivory/70">
                  {room.description}
                </p>
                <div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openReservation("stay")}
                  >
                    Inquire About This Suite
                  </Button>
                </div>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}
