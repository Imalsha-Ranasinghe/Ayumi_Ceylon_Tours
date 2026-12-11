"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function HeroBackdrop() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-0 bg-cover bg-[center_46%]"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1574611122955-5baa61496637?auto=format&fit=crop&w=2200&q=90)",
      }}
      initial={false}
      animate={reduceMotion ? undefined : { scale: [1, 1.06] }}
      transition={{ duration: 24, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
    />
  );
}
