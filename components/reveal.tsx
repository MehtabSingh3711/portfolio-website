"use client";

import React, { useRef } from "react";
import { useInView } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  width?: "fit-content" | "100%";
  delay?: number;
}

export function Reveal({ children, width = "100%", delay = 0 }: RevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} style={{ position: "relative", width }}>
      <div
        className={`motion-safe:transition-[opacity,transform,translate] motion-safe:duration-400 motion-safe:ease-out ${isInView ? '' : 'motion-safe:translate-y-4 motion-safe:opacity-0'}`}
        style={{ transitionDelay: `${delay}s` }}
      >
        {children}
      </div>
    </div>
  );
}
