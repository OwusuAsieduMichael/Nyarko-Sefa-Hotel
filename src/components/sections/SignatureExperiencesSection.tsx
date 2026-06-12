"use client";

import Image from "next/image";
import { signatureExperiences } from "@/lib/data";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/ui/FadeIn";

export function SignatureExperiencesSection() {
  return (
    <section className="section-padding bg-ivory text-charcoal">
      <div className="container-luxury">
        <FadeIn className="mb-16 text-center md:mb-24">
          <p className="mb-4 text-xs tracking-[0.35em] text-gold uppercase">
            Curated for You
          </p>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl">
            Signature Experiences
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-charcoal/60">
            Every corner of Nyarko Sefa offers a distinct journey — from restorative
            wellness to culinary artistry, each designed to awaken the senses.
          </p>
        </FadeIn>

        <StaggerContainer className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {signatureExperiences.map((experience) => (
            <StaggerItem key={experience.title}>
              <a href={experience.href} className="group block">
                <div className="relative mb-6 aspect-[3/4] overflow-hidden">
                  <Image
                    src={experience.image}
                    alt={experience.title}
                    fill
                    className="object-cover luxury-transition group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent opacity-0 luxury-transition group-hover:opacity-100" />
                </div>
                <p className="mb-2 text-xs tracking-[0.2em] text-gold uppercase">
                  {experience.subtitle}
                </p>
                <h3 className="mb-3 font-serif text-xl md:text-2xl luxury-transition group-hover:text-gold">
                  {experience.title}
                </h3>
                <p className="text-sm leading-relaxed text-charcoal/60">
                  {experience.description}
                </p>
              </a>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
