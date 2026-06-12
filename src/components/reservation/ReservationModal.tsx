"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { siteConfig, navLinks } from "@/lib/data";
import { useReservation } from "./ReservationContext";

export function ReservationModal() {
  const { isOpen, closeReservation, reservationType } = useReservation();
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) setSubmitted(false);
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const titles = {
    stay: "Reserve Your Stay",
    dining: "Dining Reservation",
    event: "Event Inquiry",
    spa: "Spa Appointment",
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-[100] bg-charcoal/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={closeReservation}
          />
          <motion.div
            className="fixed inset-x-4 top-1/2 z-[101] mx-auto max-h-[90vh] max-w-lg -translate-y-1/2 overflow-y-auto bg-ivory text-charcoal md:inset-x-auto md:left-1/2 md:-translate-x-1/2"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: "-50%", scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="reservation-title"
          >
            <div className="p-8 md:p-10">
              <div className="mb-8 flex items-start justify-between">
                <div>
                  <p className="mb-2 font-sans text-xs tracking-[0.3em] text-gold uppercase">
                    Nyarko Sefa
                  </p>
                  <h2
                    id="reservation-title"
                    className="font-serif text-2xl md:text-3xl"
                  >
                    {titles[reservationType]}
                  </h2>
                </div>
                <button
                  onClick={closeReservation}
                  className="luxury-transition text-charcoal/60 hover:text-charcoal"
                  aria-label="Close reservation form"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 text-center"
                >
                  <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-forest/10">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#2c4a3e" strokeWidth="2">
                      <path d="M20 6L9 17l-5-5" />
                    </svg>
                  </div>
                  <h3 className="mb-3 font-serif text-xl">Thank You</h3>
                  <p className="mb-8 text-charcoal/70">
                    Our concierge team will contact you within 24 hours to confirm your request.
                  </p>
                  <button
                    onClick={closeReservation}
                    className="bg-gold px-8 py-3 text-sm tracking-[0.2em] text-charcoal uppercase luxury-transition hover:bg-gold-light"
                  >
                    Close
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field label="First Name" name="firstName" required />
                    <Field label="Last Name" name="lastName" required />
                  </div>
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Phone" name="phone" type="tel" />
                  {reservationType === "stay" && (
                    <>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Check-in" name="checkin" type="date" required />
                        <Field label="Check-out" name="checkout" type="date" required />
                      </div>
                      <Field label="Guests" name="guests" type="number" min={1} max={10} />
                    </>
                  )}
                  {reservationType === "event" && (
                    <Field label="Event Type" name="eventType" placeholder="Wedding, Corporate, Celebration..." />
                  )}
                  <div>
                    <label htmlFor="message" className="mb-2 block text-xs tracking-[0.15em] text-charcoal/60 uppercase">
                      Special Requests
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm luxury-transition focus:border-gold focus:outline-none"
                      placeholder="Tell us about your ideal experience..."
                    />
                  </div>
                  <p className="text-xs text-charcoal/50">
                    Limited availability during peak season. Reserve early to secure your preferred dates.
                  </p>
                  <button
                    type="submit"
                    className="w-full bg-charcoal py-4 text-sm tracking-[0.25em] text-ivory uppercase luxury-transition hover:bg-charcoal-light"
                  >
                    Submit Inquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  placeholder,
  min,
  max,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-xs tracking-[0.15em] text-charcoal/60 uppercase">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        min={min}
        max={max}
        className="w-full border border-charcoal/20 bg-transparent px-4 py-3 text-sm luxury-transition focus:border-gold focus:outline-none"
      />
    </div>
  );
}

export function FloatingInquiry() {
  const { openReservation } = useReservation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          onClick={() => openReservation("stay")}
          className="fixed right-6 bottom-6 z-50 flex items-center gap-3 bg-gold px-6 py-4 text-charcoal shadow-2xl luxury-transition hover:bg-gold-light md:right-10 md:bottom-10"
          aria-label="Open reservation inquiry"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18" />
          </svg>
          <span className="text-xs font-medium tracking-[0.2em] uppercase">Reserve</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function StickyReservationBar() {
  const { openReservation } = useReservation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > window.innerHeight);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed top-0 right-0 left-0 z-40 hidden border-b border-gold/20 bg-charcoal/95 backdrop-blur-md md:block"
        >
          <div className="container-luxury flex items-center justify-between px-12 py-3">
            <p className="font-serif text-sm text-ivory/80">
              {siteConfig.name} · {siteConfig.location}
            </p>
            <button
              onClick={() => openReservation("stay")}
              className="border border-gold px-6 py-2 text-xs tracking-[0.2em] text-gold uppercase luxury-transition hover:bg-gold hover:text-charcoal"
            >
              Check Availability
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
