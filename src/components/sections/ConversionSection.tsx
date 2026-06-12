"use client";

import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { Button } from "@/components/ui/Button";
import { useReservation } from "@/components/reservation/ReservationContext";

export function ConversionSection() {
  const { openReservation } = useReservation();

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1571008887538-b36bb005f929?w=1920&q=80"
          alt="Sunset over the Atlantic from Nyarko Sefa resort"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-charcoal/70" />
      </div>

      <div className="section-padding relative z-10 container-luxury text-center">
        <FadeIn>
          <p className="mb-6 text-xs tracking-[0.4em] text-gold uppercase">
            Your Journey Awaits
          </p>
          <h2 className="mx-auto mb-6 max-w-3xl font-serif text-3xl leading-tight md:text-5xl lg:text-6xl">
            Experience a Place You&apos;ll
            <span className="text-gold"> Never Forget</span>
          </h2>
          <p className="mx-auto mb-4 max-w-xl text-ivory/70 md:text-lg">
            Limited suites available for the upcoming season. Allow our concierge
            to craft your perfect escape.
          </p>
          <p className="mb-12 text-sm text-gold/80">
            Exclusive direct booking benefits · Complimentary airport transfer · Welcome ritual
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button onClick={() => openReservation("stay")} size="lg">
              Begin Your Reservation
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => openReservation("event")}
            >
              Plan an Event
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
