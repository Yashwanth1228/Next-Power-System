import React from "react";
import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";
import { BreadcrumbSchema } from "@/components/seo/BreadcrumbSchema";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({ items, className }) => {
  return (
    <>
      <BreadcrumbSchema items={items} />
      <nav aria-label="Breadcrumb" className={cn("flex items-center text-xs text-slate-500 font-medium", className)}>
        <ol className="inline-flex items-center space-x-1.5 sm:space-x-2">
          <li className="inline-flex items-center">
            <Link
              href="/"
              className="inline-flex items-center text-slate-500 hover:text-[#0F172A] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500 rounded"
            >
              <Home className="w-3.5 h-3.5 mr-1" />
              <span>Home</span>
            </Link>
          </li>
          {items.map((item, idx) => (
            <li key={idx} className="inline-flex items-center">
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 mx-1 shrink-0" />
              {item.href ? (
                <Link
                  href={item.href}
                  className="text-slate-500 hover:text-[#0F172A] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-orange-500 rounded"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="text-orange-600 font-bold truncate max-w-[200px]" aria-current="page">
                  {item.label}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
};
