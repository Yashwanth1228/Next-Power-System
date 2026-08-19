"use client";

import React from "react";
import { motion, Variants } from "framer-motion";

interface StaggerItemProps {
  children: React.ReactNode;
  className?: string;
  hoverScale?: number;
  hoverY?: number;
}

export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  className = "",
  hoverScale = 1.015,
  hoverY = -6,
}) => {
  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 30,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.55,
        ease: [0.25, 0.1, 0.25, 1] as const,
      },
    },
  };

  return (
    <motion.div
      variants={itemVariants}
      whileHover={
        hoverY || hoverScale
          ? {
              y: hoverY,
              scale: hoverScale,
              transition: { duration: 0.25, ease: "easeOut" },
            }
          : undefined
      }
      className={className}
    >
      {children}
    </motion.div>
  );
};
