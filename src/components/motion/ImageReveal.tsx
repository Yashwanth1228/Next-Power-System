"use client";

import React from "react";
import { motion, useInView } from "framer-motion";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  delay?: number;
}

export const ImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt,
  className = "",
  imgClassName = "",
  delay = 0,
}) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        initial={{ opacity: 0, scale: 1.06 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.06 }}
        transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] as const }}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
