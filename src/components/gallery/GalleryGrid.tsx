"use client";

import React, { useState } from "react";
import { galleryItemsData } from "@/data/galleryData";
import { GalleryCategory, GalleryItem } from "@/types/gallery";
import { GalleryFilter } from "./GalleryFilter";
import { GalleryModal } from "./GalleryModal";
import { ImagePlaceholder } from "@/components/common/ImagePlaceholder";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

export const GalleryGrid: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeCategory === "all"
      ? galleryItemsData
      : galleryItemsData.filter((item) => item.category === activeCategory);

  const getBadgeVariant = (category: GalleryCategory) => {
    if (category === "telecom") return "cyan";
    if (category === "ev") return "ev";
    if (category === "ups") return "blue";
    if (category === "garments") return "bronze";
    return "default";
  };

  return (
    <div className="space-y-8">
      <GalleryFilter
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            hoverEffect
            onClick={() => setSelectedItem(item)}
            className="cursor-pointer bg-[#162032] border-slate-800 p-2 group hover:border-slate-700 transition-colors"
          >
            <ImagePlaceholder
              label={item.title}
              sublabel={item.mediaPlaceholderLabel}
              aspectRatio="square"
              className="rounded-lg group-hover:opacity-95 transition-opacity border-slate-800"
            />
            <CardHeader className="p-3">
              <div className="flex items-center justify-between gap-1 mb-1">
                <Badge variant={getBadgeVariant(item.category)} className="text-[10px] uppercase">
                  {item.categoryLabel}
                </Badge>
              </div>
              <CardTitle className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                {item.title}
              </CardTitle>
              <CardDescription className="text-xs text-slate-300 line-clamp-2 mt-1">
                {item.description}
              </CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <GalleryModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />
    </div>
  );
};
