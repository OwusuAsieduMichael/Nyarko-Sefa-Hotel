import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SignatureExperiencesSection } from "@/components/sections/SignatureExperiencesSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { AccommodationSection } from "@/components/sections/AccommodationSection";
import { DiningSection } from "@/components/sections/DiningSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { DestinationSection } from "@/components/sections/DestinationSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ConversionSection } from "@/components/sections/ConversionSection";
import {
  ReservationModal,
  FloatingInquiry,
  StickyReservationBar,
} from "@/components/reservation/ReservationModal";

export default function HomePage() {
  return (
    <>
      <Header />
      <StickyReservationBar />
      <main>
        <HeroSection />
        <ExperienceSection />
        <SignatureExperiencesSection />
        <TrustSection />
        <AccommodationSection />
        <DiningSection />
        <EventsSection />
        <DestinationSection />
        <TestimonialsSection />
        <ConversionSection />
      </main>
      <Footer />
      <ReservationModal />
      <FloatingInquiry />
    </>
  );
}
