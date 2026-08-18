import React from "react";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs, BreadcrumbItem } from "./Breadcrumbs";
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
        "relative py-14 sm:py-16 border-b border-slate-800 text-white overflow-hidden bg-[#08090D] tech-grid-dark",
        className
      )}
    >
      {/* Background ambient radial light */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-purple-600/15 via-blue-600/10 to-orange-500/10 rounded-full blur-3xl pointer-events-none" />

      <Container size="xl" className="relative z-10 space-y-4">
        <Breadcrumbs items={breadcrumbs} className="mb-2" />

        <div className="space-y-3 max-w-3xl">
          {pill && (
            <Badge variant={pillVariant} className="uppercase tracking-widest text-[10px] py-1 px-3">
              {pill}
            </Badge>
          )}

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight">
            {title}
          </h1>

          {description && (
            <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal pt-1">
              {description}
            </p>
          )}
        </div>
      </Container>
    </div>
  );
};
