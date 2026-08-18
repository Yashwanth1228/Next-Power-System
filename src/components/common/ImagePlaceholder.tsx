"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Image as ImageIcon } from "lucide-react";

interface ImagePlaceholderProps extends React.HTMLAttributes<HTMLDivElement> {
  src?: string;
  label?: string;
  sublabel?: string;
  aspectRatio?: "video" | "square" | "portrait" | "wide";
  className?: string;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  src,
  label = "Technical Media Showcase",
  sublabel = "Next Power System",
  aspectRatio = "video",
  className,
  ...props
}) => {
  const [imageError, setImageError] = useState(false);

  const aspectClasses = {
    video: "aspect-video",
    square: "aspect-square",
    portrait: "aspect-[3/4]",
    wide: "aspect-[21/9]",
  };

  return (
    <div
      className={cn(
        "relative w-full rounded-xl bg-slate-100 border border-slate-200 flex flex-col items-center justify-center p-0 text-center overflow-hidden group shadow-inner",
        aspectClasses[aspectRatio],
        className
      )}
      {...props}
    >
      {src && !imageError ? (
        <img
          src={src}
          alt={label}
          onError={() => setImageError(true)}
          className="w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="relative z-10 flex flex-col items-center max-w-xs p-6">
          {/* Background Engineering Technical Pattern */}
          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#00000012_1px,transparent_1px),linear-gradient(to_bottom,#00000012_1px,transparent_1px)] bg-[size:16px_16px]" />

          <div className="w-12 h-12 rounded-full bg-slate-200/80 border border-slate-300 flex items-center justify-center text-slate-700 mb-3 shadow-sm group-hover:scale-105 transition-transform duration-300">
            <ImageIcon className="w-6 h-6" />
          </div>
          <span className="text-sm font-semibold text-slate-800 tracking-wide">
            {label}
          </span>
          {sublabel && (
            <span className="text-xs text-slate-500 mt-1 font-mono">
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
