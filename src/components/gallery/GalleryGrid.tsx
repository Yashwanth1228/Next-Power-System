"use client";

import React, { useState, useEffect } from "react";
import { galleryItemsData } from "@/data/galleryData";
import { GalleryCategory, GalleryItem } from "@/types/gallery";
import { GalleryFilter } from "./GalleryFilter";
import { GalleryModal } from "./GalleryModal";
import { Card, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { StaggerContainer } from "@/components/motion/StaggerContainer";
import { StaggerItem } from "@/components/motion/StaggerItem";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ArrowRight, ImageIcon } from "lucide-react";
import { GalleryItemCMS } from "@/lib/cms/cmsTypes";

export const GalleryGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>(galleryItemsData);

  useEffect(() => {
    async function fetchPublishedGallery() {
      try {
        const res = await fetch("/api/admin/cms/gallery");
        if (res.ok) {
          const result = await res.json();
          if (Array.isArray(result.data)) {
            const published = result.data
              .filter((item: GalleryItemCMS) => item.status === "published")
              .sort((a: GalleryItemCMS, b: GalleryItemCMS) => a.displayOrder - b.displayOrder)
              .map((item: GalleryItemCMS) => ({
                id: item.id,
                title: item.title,
                category: item.category as Exclude<GalleryCategory, "all">,
                categoryLabel: item.categoryLabel || item.category,
                description: item.description,
                image: item.mediaUrl,
                alt: item.altText,
                featured: item.featured,
              }));

            if (published.length > 0) {
              setGalleryItems(published);
            }
          }
        }
      } catch {
        // Maintain authentic fallback galleryItemsData
      }
    }
    fetchPublishedGallery();
  }, []);

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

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

  const getCardStyle = (category: string) => {
    switch (category) {
      case "telecom":
        return "border-cyan-200/90 hover:border-cyan-400 shadow-[0_4px_16px_-2px_rgba(6,182,212,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(6,182,212,0.25)]";
      case "ev":
        return "border-emerald-200/90 hover:border-emerald-400 shadow-[0_4px_16px_-2px_rgba(16,185,129,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(16,185,129,0.25)]";
      case "ups":
        return "border-orange-200/90 hover:border-orange-400 shadow-[0_4px_16px_-2px_rgba(249,115,22,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(249,115,22,0.25)]";
      case "garments":
        return "border-purple-200/90 hover:border-purple-400 shadow-[0_4px_16px_-2px_rgba(124,58,237,0.12)] hover:shadow-[0_8px_24px_-4px_rgba(124,58,237,0.25)]";
      case "corporate":
        return "border-slate-200 hover:border-slate-400 shadow-[0_4px_16px_-2px_rgba(15,23,42,0.08)] hover:shadow-[0_8px_24px_-4px_rgba(15,23,42,0.18)]";
      default:
        return "border-slate-200 hover:border-slate-400 shadow-2xs";
    }
  };

  return (
    <div className="space-y-10">
      <GalleryFilter
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      {filteredItems.length === 0 ? (
        <div className="p-12 text-center bg-[#F8FAFC] rounded-3xl border border-slate-200 max-w-lg mx-auto space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center mx-auto text-slate-400">
            <ImageIcon className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#0F172A]">More Visuals Coming Soon</h3>
            <p className="text-xs text-[#475569]">
              Additional visual media for this division will be published upon client update.
            </p>
          </div>
        </div>
      ) : (
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <StaggerItem key={item.id} className="col-span-1 h-full">
              <Card
                onClick={() => setSelectedItem(item)}
                className={`bg-white rounded-2xl p-4 transition-all duration-300 cursor-pointer group flex flex-col justify-between h-full border ${getCardStyle(
                  item.category
                )}`}
              >
                <div className="space-y-4">
                  {/* Fixed Aspect Ratio Image Container (4:3) */}
                  <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden bg-slate-100 group">
                    <ImageReveal
                      src={item.image}
                      alt={item.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Top Overlay Badge */}
                    <div className="absolute top-3 left-3">
                      <Badge variant={getBadgeVariant(item.category)} className="uppercase text-[10px]">
                        {item.categoryLabel}
                      </Badge>
                    </div>
                  </div>

                  {/* Uniform Metadata Content */}
                  <div className="space-y-2 px-1">
                    <CardTitle className="text-base font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors leading-snug line-clamp-1">
                      {item.title}
                    </CardTitle>

                    <CardDescription className="text-xs text-[#475569] leading-relaxed line-clamp-2 font-normal min-h-[36px]">
                      {item.description}
                    </CardDescription>
                  </div>
                </div>

                {/* Uniform Card Footer Action */}
                <div className="pt-3 mt-4 border-t border-slate-100 flex items-center justify-between text-xs font-mono text-slate-500 group-hover:text-[#F97316] transition-colors px-1">
                  <span className="font-semibold">View Visual</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      )}

      <GalleryModal
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={(newItem) => setSelectedItem(newItem)}
      />
    </div>
  );
};
