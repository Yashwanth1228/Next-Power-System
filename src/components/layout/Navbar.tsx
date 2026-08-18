"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navigationLinks } from "@/data/navigationData";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import {
  ChevronDown,
  Menu,
  X,
  Radio,
  Zap,
  BatteryCharging,
  Scissors,
  Cpu,
} from "lucide-react";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Escape key handler for accessibility
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const closeMenus = () => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case "Radio":
        return <Radio className="w-4 h-4 text-cyan-600" />;
      case "Zap":
        return <Zap className="w-4 h-4 text-emerald-600" />;
      case "BatteryCharging":
        return <BatteryCharging className="w-4 h-4 text-orange-600" />;
      case "Scissors":
        return <Scissors className="w-4 h-4 text-purple-600" />;
      default:
        return <Cpu className="w-4 h-4 text-cyan-600" />;
    }
  };

  const getIconBgClass = (iconName: string) => {
    switch (iconName) {
      case "Radio":
        return "bg-cyan-50 border-cyan-200/80";
      case "Zap":
        return "bg-emerald-50 border-emerald-200/80";
      case "BatteryCharging":
        return "bg-orange-50 border-orange-200/80";
      case "Scissors":
        return "bg-purple-50 border-purple-200/80";
      default:
        return "bg-slate-50 border-slate-200";
    }
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200 border-b",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-slate-200 shadow-xs py-3"
          : "bg-white border-slate-200/80 py-4"
      )}
    >
      <Container size="xl">
        <div className="flex items-center justify-between" ref={navRef}>
          {/* Brand Logo / Wordmark */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-lg p-1"
            aria-label="Next Power System Home"
          >
            <div className="w-10 h-10 rounded-xl bg-orange-600 flex items-center justify-center text-white font-extrabold text-lg shadow-sm group-hover:bg-orange-500 transition-colors">
              NP
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-lg text-[#0F172A] tracking-tight leading-none">
                  NEXT POWER
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 inline-block" />
              </div>
              <span className="text-[10px] font-mono font-bold text-slate-500 tracking-widest uppercase mt-0.5">
                SYSTEM
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2" aria-label="Main Navigation">
            {navigationLinks.map((item) => {
              if (item.children) {
                const isChildActive = item.children.some(
                  (child) => pathname === child.href
                );
                return (
                  <div
                    key={item.title}
                    className="relative group"
                    onMouseEnter={() => setDropdownOpen(true)}
                    onMouseLeave={() => setDropdownOpen(false)}
                  >
                    <button
                      onClick={() => setDropdownOpen(!dropdownOpen)}
                      className={cn(
                        "relative inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                        isChildActive
                          ? "text-[#0F172A] font-bold"
                          : "text-[#0F172A] hover:text-orange-600"
                      )}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 text-slate-500 transition-transform duration-200",
                          dropdownOpen && "rotate-180 text-orange-600"
                        )}
                      />

                      {/* Active Route Indicator */}
                      {isChildActive && (
                        <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-orange-600 rounded-full" />
                      )}
                    </button>

                    {/* Solutions Dropdown Card */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.18, ease: "easeOut" }}
                          className="absolute left-0 top-full pt-2 w-80 z-50"
                        >
                          <div className="bg-white rounded-xl border border-slate-200 shadow-xl p-2.5 space-y-1">
                            <div className="px-3 py-1.5 text-[10px] font-mono font-semibold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
                              BUSINESS DIVISIONS
                            </div>
                            {item.children.map((child) => {
                              const isSubActive = pathname === child.href;
                              return (
                                <Link
                                  key={child.title}
                                  href={child.href}
                                  onClick={closeMenus}
                                  className={cn(
                                    "flex items-start gap-3 p-2.5 rounded-lg transition-colors group/sub",
                                    isSubActive
                                      ? "bg-slate-50 text-slate-900 font-medium border border-slate-200/80"
                                      : "hover:bg-slate-50 text-slate-700 hover:text-slate-900"
                                  )}
                                >
                                  <div
                                    className={cn(
                                      "p-2 rounded-lg border shrink-0 mt-0.5 shadow-2xs transition-transform group-hover/sub:scale-105",
                                      getIconBgClass(child.iconName)
                                    )}
                                  >
                                    {getIcon(child.iconName)}
                                  </div>
                                  <div>
                                    <div className="text-sm font-bold text-[#0F172A] group-hover/sub:text-orange-600 transition-colors">
                                      {child.title}
                                    </div>
                                    <div className="text-xs text-slate-500 line-clamp-2 mt-0.5 leading-snug">
                                      {child.description}
                                    </div>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  onClick={closeMenus}
                  className={cn(
                    "relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                    isActive
                      ? "text-[#0F172A] font-bold"
                      : "text-[#0F172A] hover:text-orange-600"
                  )}
                >
                  <span>{item.title}</span>
                  {/* Minimal Orange Active Indicator */}
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-0.5 bg-orange-600 rounded-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Orange CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href="/contact"
              variant="primary"
              size="md"
              className="rounded-xl font-semibold shadow-[0_4px_14px_rgba(249,115,22,0.18)]"
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#0F172A] hover:bg-slate-100 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 transition-colors"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-[#0F172A]" />
              ) : (
                <Menu className="w-6 h-6 text-[#0F172A]" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="lg:hidden overflow-hidden border-t border-slate-200 mt-3 pt-3 pb-4 space-y-4 bg-white rounded-b-2xl shadow-xl px-2"
            >
              <nav className="flex flex-col space-y-1">
                {navigationLinks.map((item) => {
                  if (item.children) {
                    return (
                      <div key={item.title} className="space-y-1 py-1">
                        <button
                          onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                          className="w-full flex items-center justify-between px-3.5 py-2.5 text-base font-semibold text-[#0F172A] rounded-lg hover:bg-slate-50"
                        >
                          <span>{item.title}</span>
                          <ChevronDown
                            className={cn(
                              "w-4 h-4 text-slate-500 transition-transform duration-200",
                              mobileSolutionsOpen && "rotate-180 text-orange-600"
                            )}
                          />
                        </button>

                        {mobileSolutionsOpen && (
                          <div className="pl-3 space-y-1 border-l-2 border-slate-200 ml-3 my-1">
                            {item.children.map((child) => {
                              const isSubActive = pathname === child.href;
                              return (
                                <Link
                                  key={child.title}
                                  href={child.href}
                                  onClick={closeMenus}
                                  className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors",
                                    isSubActive
                                      ? "bg-orange-50 text-orange-600 font-bold"
                                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                                  )}
                                >
                                  <div className={cn("p-1.5 rounded-md border shrink-0", getIconBgClass(child.iconName))}>
                                    {getIcon(child.iconName)}
                                  </div>
                                  <span>{child.title}</span>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }

                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.title}
                      href={item.href}
                      onClick={closeMenus}
                      className={cn(
                        "px-3.5 py-2.5 text-base font-medium rounded-lg transition-colors flex items-center justify-between",
                        isActive
                          ? "bg-orange-50 text-orange-600 font-bold"
                          : "text-[#0F172A] hover:bg-slate-50 hover:text-orange-600"
                      )}
                    >
                      <span>{item.title}</span>
                      {isActive && (
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-600" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-slate-100">
                <Button
                  href="/contact"
                  onClick={closeMenus}
                  variant="primary"
                  size="lg"
                  className="w-full justify-center rounded-xl font-semibold shadow-md"
                >
                  Get in Touch
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </Container>
    </header>
  );
};
