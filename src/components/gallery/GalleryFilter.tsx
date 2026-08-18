"use client";

import React from "react";
import { GalleryCategory } from "@/types/gallery";
import { cn } from "@/lib/utils";

interface GalleryFilterProps {
  activeCategory: GalleryCategory;
  onSelectCategory: (category: GalleryCategory) => void;
}

export const GalleryFilter: React.FC<GalleryFilterProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const categories: { id: GalleryCategory; label: string }[] = [
    { id: "all", label: "All Showcase Media" },
    { id: "telecom", label: "Telecom PIU Services" },
    { id: "ev", label: "EV Conversion" },
    { id: "ups", label: "UPS Solutions" },
    { id: "garments", label: "Tailored Garments" },
  ];

  return (
    <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
      {categories.map((cat) => {
        const isActive = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={cn(
              "px-4 py-2 rounded-lg text-xs font-mono font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
              isActive
                ? "bg-blue-600 text-white shadow-md border border-blue-500/40"
                : "bg-[#162032] border border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white"
            )}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
};
