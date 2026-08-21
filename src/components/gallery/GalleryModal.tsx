"use client";

import React, { useEffect, useCallback } from "react";
import { GalleryItem } from "@/types/gallery";
import { Badge } from "@/components/ui/Badge";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

interface GalleryModalProps {
  item: GalleryItem | null;
  items: GalleryItem[];
  onClose: () => void;
  onNavigate: (item: GalleryItem) => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({
  item,
  items,
  onClose,
  onNavigate,
}) => {
  const currentIndex = item ? items.findIndex((i) => i.id === item.id) : -1;
  const hasPrevious = currentIndex > 0;
  const hasNext = currentIndex >= 0 && currentIndex < items.length - 1;

  const handlePrevious = useCallback(() => {
    if (hasPrevious) {
      onNavigate(items[currentIndex - 1]);
    }
  }, [hasPrevious, currentIndex, items, onNavigate]);

  const handleNext = useCallback(() => {
    if (hasNext) {
      onNavigate(items[currentIndex + 1]);
    }
  }, [hasNext, currentIndex, items, onNavigate]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!item) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrevious();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    if (item) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [item, onClose, handlePrevious, handleNext]);

  if (!item) return null;

  const getBadgeVariant = (category: string) => {
    switch (category) {
      case "telecom":
        return "cyan";
      case "ev":
        return "ev";
      case "ups":
        return "orange";
      case "garments":
        return "purple";
      case "corporate":
        return "blue";
      default:
        return "default";
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-4xl bg-white rounded-3xl border border-slate-200 text-slate-900 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="p-4 sm:p-6 border-b border-slate-100 flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-2">
            <Badge variant={getBadgeVariant(item.category)} className="uppercase text-[10px]">
              {item.categoryLabel}
            </Badge>
            <span className="text-xs font-mono text-slate-500">
              {currentIndex + 1} of {items.length}
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body & Image Container */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
          <div className="relative rounded-2xl bg-slate-900 overflow-hidden group shadow-inner">
            <img
              src={item.image}
              alt={item.alt}
              className="w-full h-auto max-h-[55vh] object-contain mx-auto"
            />

            {/* Navigation Arrows */}
            {hasPrevious && (
              <button
                onClick={handlePrevious}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg border border-slate-200 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            {hasNext && (
              <button
                onClick={handleNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/90 hover:bg-white text-slate-900 shadow-lg border border-slate-200 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Image Information Details */}
          <div className="space-y-3">
            <h3 id="modal-title" className="text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              {item.title}
            </h3>

            <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
              {item.description}
            </p>

            {item.isPlaceholder && (
              <div className="pt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 border border-amber-200 text-amber-800 rounded-lg text-[11px] font-mono font-medium">
                  <ImageIcon className="w-3.5 h-3.5 text-amber-600" />
                  Sample Business Media — Official Client Content To Be Updated
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
