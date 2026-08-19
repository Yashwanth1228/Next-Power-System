import React from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";
import { WordReveal } from "@/components/motion/WordReveal";
import { cn } from "@/lib/utils";

interface PageHeroProps {
  pill?: string;
  pillVariant?: "default" | "blue" | "ev" | "cyan" | "amber" | "bronze" | "purple" | "orange" | "outline" | "dark";
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  className?: string;
}

export const PageHero: React.FC<PageHeroProps> = ({
  pill,
  pillVariant = "orange",
  title,
  description,
  breadcrumbs,
  className,
}) => {
  return (
    <div
      className={cn(
        "relative -mt-[76px] sm:-mt-[88px] pt-24 sm:pt-28 pb-14 sm:pb-16 border-b border-slate-200/90 text-slate-900 overflow-hidden bg-[#F8FAFC] tech-grid-light",
        className
      )}
    >
      {/* Background ambient radial light */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/5 via-orange-500/5 to-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <Container size="xl" className="relative z-10 space-y-4">
        <Breadcrumbs items={breadcrumbs} className="mb-2" />

        <div className="space-y-3 max-w-3xl">
          {pill && (
            <Badge variant={pillVariant} className="uppercase tracking-widest text-[10px] py-1 px-3">
              {pill}
            </Badge>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            <WordReveal text={title} />
          </h1>

          {description && (
            <p className="text-base sm:text-lg text-[#475569] leading-relaxed font-normal pt-1">
              {description}
            </p>
          )}
        </div>
      </Container>
    </div>
  );
};
