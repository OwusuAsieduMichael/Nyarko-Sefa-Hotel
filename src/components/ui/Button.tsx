"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
}

const variants = {
  primary:
    "bg-gold text-charcoal hover:bg-gold-light border border-gold",
  secondary:
    "bg-forest text-ivory hover:bg-forest-light border border-forest",
  outline:
    "bg-transparent text-ivory border border-ivory/40 hover:border-gold hover:text-gold",
  ghost:
    "bg-transparent text-gold hover:text-gold-light underline-offset-4 hover:underline",
};

const sizes = {
  sm: "px-5 py-2.5 text-xs tracking-[0.15em]",
  md: "px-8 py-3.5 text-sm tracking-[0.2em]",
  lg: "px-10 py-4 text-sm tracking-[0.25em]",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  href,
  type = "button",
}: ButtonProps) {
  const classes = `inline-flex items-center justify-center font-sans font-medium uppercase luxury-transition ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.button>
  );
}
