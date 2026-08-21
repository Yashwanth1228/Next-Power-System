"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { navigationLinks } from "@/data/navigationData";
import { Button } from "@/components/ui/Button";
import {
  ChevronDown,
  Menu,
  X,
  Radio,
  Zap,
  BatteryCharging,
  Scissors,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileSolutionsOpen, setMobileSolutionsOpen] = useState(false);
  const pathname = usePathname();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown / mobile menu on outside click or ESC key
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
  };

  const getIcon = (iconName?: string) => {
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
        return <ShieldCheck className="w-4 h-4 text-orange-600" />;
    }
  };

  const getIconBgClass = (iconName?: string) => {
    switch (iconName) {
      case "Radio":
        return "bg-cyan-50 border-cyan-200";
      case "Zap":
        return "bg-emerald-50 border-emerald-200";
      case "BatteryCharging":
        return "bg-orange-50 border-orange-200";
      case "Scissors":
        return "bg-purple-50 border-purple-200";
      default:
        return "bg-slate-50 border-slate-200";
    }
  };

  return (
    <header
      className="sticky top-2 sm:top-4 z-50 w-full px-3 sm:px-6 lg:px-8 pointer-events-none transition-all duration-300"
    >
      {/* FLOATING PILL NAVBAR CONTAINER */}
      <div
        ref={navRef}
        className={cn(
          "pointer-events-auto max-w-7xl mx-auto rounded-full transition-all duration-300 border shadow-lg relative",
          scrolled
            ? "bg-white/98 backdrop-blur-xl border-slate-300/90 shadow-2xl shadow-slate-950/10 py-2 px-4 sm:px-6 lg:px-8"
            : "bg-white/95 backdrop-blur-md border-slate-200/90 shadow-xl shadow-slate-900/5 py-2.5 px-4 sm:px-6 lg:px-8"
        )}
      >
        <div className="flex items-center justify-between">
          {/* Brand Official Logo */}
          <Link
            href="/"
            onClick={closeMenus}
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 rounded-full py-0.5"
            aria-label="Next Power System Home Page"
          >
            <img
              src="/images/logo.png"
              alt="Next Power System Logo"
              className="h-10 sm:h-12 max-h-12 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation Links */}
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
                        "relative inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                        isChildActive
                          ? "text-[#0F172A] font-bold bg-orange-50/70 text-orange-600"
                          : "text-[#0F172A] hover:text-orange-600 hover:bg-slate-50"
                      )}
                      aria-expanded={dropdownOpen}
                      aria-haspopup="true"
                      aria-label="Solutions business divisions dropdown menu"
                    >
                      <span>{item.title}</span>
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 text-slate-500 transition-transform duration-200",
                          (dropdownOpen || isChildActive) && "rotate-180 text-orange-600"
                        )}
                      />

                      {/* Active Route Orange Underline Line */}
                      {isChildActive && (
                        <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-orange-600 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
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
                          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl p-2.5 space-y-1">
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
                                    "flex items-start gap-3 p-2.5 rounded-xl transition-colors group/sub focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                                    isSubActive
                                      ? "bg-orange-50/80 text-orange-600 font-bold border border-orange-200/80"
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
                    "relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                    isActive
                      ? "text-orange-600 font-bold bg-orange-50/70"
                      : "text-[#0F172A] hover:text-orange-600 hover:bg-slate-50"
                  )}
                >
                  <span>{item.title}</span>

                  {/* Active Route Orange Underline Line */}
                  {isActive && (
                    <span className="absolute bottom-1 left-4 right-4 h-0.5 bg-orange-600 rounded-full shadow-[0_0_8px_rgba(249,115,22,0.6)]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Orange Pill CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Button
              href="/contact"
              variant="primary"
              size="md"
              className="rounded-full px-6 py-2.5 font-semibold shadow-[0_4px_14px_rgba(249,115,22,0.22)] hover:scale-105 transition-all"
            >
              Get in Touch
            </Button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#0F172A] hover:bg-slate-100 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500 transition-colors"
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

        {/* Mobile Navigation Dropdown Card */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
              className="lg:hidden absolute top-full left-0 right-0 mt-2.5 z-50 bg-white rounded-2xl border border-slate-200/90 shadow-2xl p-3 space-y-2"
            >
              <nav className="flex flex-col space-y-0.5">
                {navigationLinks.map((item) => {
                  if (item.children) {
                    return (
                      <div key={item.title} className="space-y-0.5">
                        <button
                          onClick={() => setMobileSolutionsOpen(!mobileSolutionsOpen)}
                          className="w-full flex items-center justify-between px-3.5 py-2 text-sm font-semibold text-[#0F172A] rounded-xl hover:bg-slate-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500"
                          aria-label="Toggle mobile solutions menu"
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
                          <div className="pl-2 space-y-0.5 border-l-2 border-orange-500/40 ml-3 my-1">
                            {item.children.map((child) => {
                              const isSubActive = pathname === child.href;
                              return (
                                <Link
                                  key={child.title}
                                  href={child.href}
                                  onClick={closeMenus}
                                  className={cn(
                                    "flex items-center gap-2.5 px-3 py-2 text-xs font-medium rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                                    isSubActive
                                      ? "bg-orange-50 text-orange-600 font-bold border border-orange-200/80"
                                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                                  )}
                                >
                                  <div className={cn("p-1 rounded-md border shrink-0", getIconBgClass(child.iconName))}>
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
                        "px-3.5 py-2 text-sm font-medium rounded-xl transition-colors flex items-center justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-500",
                        isActive
                          ? "bg-orange-50 text-orange-600 font-bold border border-orange-200/80"
                          : "text-[#0F172A] hover:bg-slate-50 hover:text-orange-600"
                      )}
                    >
                      <span>{item.title}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="pt-2 border-t border-slate-100">
                <Button
                  href="/contact"
                  onClick={closeMenus}
                  variant="primary"
                  size="md"
                  className="w-full justify-center rounded-xl font-semibold shadow-md py-2.5"
                >
                  Get in Touch
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
