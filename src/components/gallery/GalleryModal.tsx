"use client";

import React, { useEffect } from "react";
import { GalleryItem } from "@/types/gallery";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { Badge } from "@/components/ui/Badge";
import { X } from "lucide-react";

interface GalleryModalProps {
  item: GalleryItem | null;
  onClose: () => void;
}

export const GalleryModal: React.FC<GalleryModalProps> = ({ item, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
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
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 text-white shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-4">
          <ImagePlaceholder
            label={item.title}
            sublabel={item.mediaPlaceholderLabel}
            aspectRatio="video"
            className="rounded-xl border-slate-800"
          />

          <div className="space-y-2">
            <Badge variant="blue" className="w-fit">
              {item.categoryLabel}
            </Badge>
            <h3 id="modal-title" className="text-xl font-bold text-white">
              {item.title}
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {item.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
