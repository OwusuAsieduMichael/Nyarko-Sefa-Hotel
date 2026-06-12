"use client";

import { awards, stats } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function TrustSection() {
  return (
    <section className="section-padding bg-charcoal-light">
      <div className="container-luxury">
        <FadeIn className="mb-16 text-center">
          <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
            Recognition & Trust
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Celebrated Worldwide
          </h2>
        </FadeIn>

        <StaggerContainer className="mb-20 grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat) => (
            <StaggerItem key={stat.label} className="text-center">
              <p className="mb-2 font-serif text-4xl text-gold md:text-5xl">
                {stat.value}
              </p>
              <p className="text-xs tracking-[0.2em] text-ivory/60 uppercase">
                {stat.label}
              </p>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <StaggerContainer className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {awards.map((award) => (
            <StaggerItem
              key={award.title}
              className="border border-ivory/10 p-8 luxury-transition hover:border-gold/40"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center border border-gold/40">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#c4a35a">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="mb-1 font-serif text-lg">{award.title}</h3>
              <p className="text-sm text-ivory/50">{award.subtitle}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
