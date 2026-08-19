import React from "react";
import { cn } from "@/lib/utils";
import { Badge } from "./Badge";
import { WordReveal } from "@/components/motion/WordReveal";

interface SectionHeaderProps {
  pill?: string;
  pillVariant?: "default" | "blue" | "ev" | "cyan" | "amber" | "bronze" | "purple" | "orange" | "outline" | "dark";
  title: string;
  description?: string;
  align?: "left" | "center" | "right";
  dark?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  pill,
  pillVariant = "blue",
  title,
  description,
  align = "center",
  dark = false,
  className,
}) => {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  return (
    <div className={cn("flex flex-col max-w-3xl mb-12 sm:mb-16", alignmentClasses[align], className)}>
      {pill && (
        <Badge variant={pillVariant} className="mb-3 uppercase tracking-widest text-[10px]">
          {pill}
        </Badge>
      )}
      <h2
        className={cn(
          "text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight leading-tight",
          dark ? "text-white" : "text-slate-900"
        )}
      >
        <WordReveal text={title} />
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3.5 text-base sm:text-lg leading-relaxed font-normal",
            dark ? "text-slate-300" : "text-slate-600"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
};
