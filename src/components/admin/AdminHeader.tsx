"use client";

import React from "react";
import Link from "next/link";
import { AdminUser } from "@/types/admin";
import { AdminProfileMenu } from "./AdminProfileMenu";
import { Menu, ExternalLink, Bell } from "lucide-react";

interface AdminHeaderProps {
  user: AdminUser;
  pageTitle: string;
  onOpenMobileSidebar: () => void;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({
  user,
  pageTitle,
  onOpenMobileSidebar,
}) => {
  return (
    <header className="sticky top-0 z-20 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
      <div className="flex items-center gap-3">
        {/* Mobile Hamburger Menu Toggle Button */}
        <button
          onClick={onOpenMobileSidebar}
          className="lg:hidden p-2 text-slate-700 hover:bg-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500 transition-colors"
          aria-label="Open Mobile Navigation Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Page Title & Context */}
        <div>
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
            ADMIN CMS / PORTAL
          </div>
          <h1 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight">
            {pageTitle}
          </h1>
        </div>
      </div>

      {/* Header Right Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* View Public Website Link */}
        <Link
          href="/"
          target="_blank"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-orange-600 bg-slate-100 hover:bg-orange-50 rounded-full transition-colors border border-slate-200"
          title="View Public Website in new tab"
        >
          <span>View Website</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>

        {/* Notifications Placeholder Icon */}
        <div className="relative p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors cursor-not-allowed" title="Notifications coming in future phase">
          <Bell className="w-4 h-4" />
        </div>

        {/* Admin Profile Dropdown Menu */}
        <AdminProfileMenu user={user} />
      </div>
    </header>
  );
};
