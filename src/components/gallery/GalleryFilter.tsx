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
    { id: "all", label: "All Visuals" },
    { id: "telecom", label: "Telecom Services" },
    { id: "ev", label: "EV Conversion" },
    { id: "ups", label: "UPS Solutions" },
    { id: "garments", label: "Tailored Garments" },
    { id: "corporate", label: "Corporate & Leadership" },
  ];

  return (
    <div className="w-full overflow-x-auto no-scrollbar pb-2">
      <div className="flex items-center justify-start md:justify-center gap-2 min-w-max px-1">
        {categories.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={cn(
                "px-4 py-2.5 rounded-xl text-xs font-mono font-bold tracking-wide transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                isActive
                  ? "bg-[#F97316] text-white shadow-md shadow-orange-500/20 border border-orange-600"
                  : "bg-white border border-slate-200 text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] hover:border-slate-300 shadow-2xs"
              )}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
