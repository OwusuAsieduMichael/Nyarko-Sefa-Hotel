"use client";

import { createContext, useContext, useState, ReactNode, useCallback } from "react";

interface ReservationContextType {
  isOpen: boolean;
  openReservation: (type?: ReservationType) => void;
  closeReservation: () => void;
  reservationType: ReservationType;
}

type ReservationType = "stay" | "dining" | "event" | "spa";

const ReservationContext = createContext<ReservationContextType | null>(null);

export function ReservationProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [reservationType, setReservationType] = useState<ReservationType>("stay");

  const openReservation = useCallback((type: ReservationType = "stay") => {
    setReservationType(type);
    setIsOpen(true);
    document.body.style.overflow = "hidden";
  }, []);

  const closeReservation = useCallback(() => {
    setIsOpen(false);
    document.body.style.overflow = "";
  }, []);

  return (
    <ReservationContext.Provider
      value={{ isOpen, openReservation, closeReservation, reservationType }}
    >
      {children}
    </ReservationContext.Provider>
  );
}

export function useReservation() {
  const context = useContext(ReservationContext);
  if (!context) {
    throw new Error("useReservation must be used within ReservationProvider");
  }
  return context;
}
