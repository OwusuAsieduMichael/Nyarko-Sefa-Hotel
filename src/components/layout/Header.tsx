"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { siteConfig, navLinks } from "@/lib/data";
import { useReservation } from "@/components/reservation/ReservationContext";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openReservation } = useReservation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 luxury-transition ${
          scrolled || menuOpen
            ? "bg-charcoal/95 backdrop-blur-md"
            : "bg-gradient-to-b from-charcoal/60 to-transparent"
        }`}
      >
        <div className="container-luxury flex items-center justify-between px-6 py-5 md:px-12 md:py-6">
          <a href="#" className="group" aria-label={`${siteConfig.name} home`}>
            <span className="block font-serif text-xl tracking-[0.08em] text-ivory md:text-2xl">
              {siteConfig.name}
            </span>
            <span className="mt-0.5 block text-[10px] tracking-[0.35em] text-gold/80 uppercase">
              {siteConfig.location}
            </span>
          </a>

          <nav className="hidden items-center gap-10 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs tracking-[0.2em] text-ivory/80 uppercase luxury-transition hover:text-gold"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <button
              onClick={() => openReservation("stay")}
              className="hidden border border-gold/60 px-5 py-2.5 text-xs tracking-[0.2em] text-gold uppercase luxury-transition hover:bg-gold hover:text-charcoal sm:block"
            >
              Reserve
            </button>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex flex-col gap-1.5 p-2 lg:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span
                className={`block h-px w-6 bg-ivory luxury-transition ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
              />
              <span
                className={`block h-px w-6 bg-ivory luxury-transition ${menuOpen ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-px w-6 bg-ivory luxury-transition ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
              />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-charcoal lg:hidden"
          >
            <nav className="flex flex-col items-center gap-8" aria-label="Mobile navigation">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                  className="font-serif text-2xl text-ivory luxury-transition hover:text-gold"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.08, duration: 0.5 }}
                onClick={() => {
                  setMenuOpen(false);
                  openReservation("stay");
                }}
                className="mt-4 border border-gold px-10 py-4 text-sm tracking-[0.2em] text-gold uppercase"
              >
                Reserve Your Stay
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
