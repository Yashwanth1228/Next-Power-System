"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  FileText,
  Layers,
  Wrench,
  Zap,
  BatteryCharging,
  Scissors,
  Image as ImageIcon,
  FolderKanban,
  Inbox,
  Search,
  Settings,
  Users,
  X,
  ShieldCheck,
  Compass,
  Globe,
  Phone,
  CheckSquare,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminNavGroup, AdminRole } from "@/types/admin";
import { canAccessRoute } from "@/config/permissions";

export const adminNavGroupsData: AdminNavGroup[] = [
  {
    groupName: "MAIN",
    items: [
      {
        title: "Dashboard",
        href: "/admin/dashboard",
        iconName: "LayoutDashboard",
      },
    ],
  },
  {
    groupName: "CONTENT",
    items: [
      {
        title: "Homepage CMS",
        href: "/admin/content/homepage",
        iconName: "FileText",
      },
      {
        title: "About Page CMS",
        href: "/admin/content/about",
        iconName: "FileText",
      },
      {
        title: "Contact Page CMS",
        href: "/admin/content/contact",
        iconName: "Phone",
      },
      {
        title: "Business Divisions",
        href: "/admin/content/divisions",
        iconName: "Layers",
      },
      {
        title: "Services (Telecom)",
        href: "/admin/content/services/telecom",
        iconName: "Wrench",
      },
      {
        title: "EV Conversion",
        href: "/admin/content/ev-conversion",
        iconName: "Zap",
      },
      {
        title: "UPS Solutions",
        href: "/admin/content/ups",
        iconName: "BatteryCharging",
      },
      {
        title: "Tailored Garments",
        href: "/admin/content/garments",
        iconName: "Scissors",
      },
      {
        title: "Gallery CMS",
        href: "/admin/content/gallery",
        iconName: "ImageIcon",
      },
    ],
  },
  {
    groupName: "MEDIA",
    items: [
      {
        title: "Media Library",
        href: "/admin/media",
        iconName: "FolderKanban",
      },
    ],
  },
  {
    groupName: "COMMUNICATION",
    items: [
      {
        title: "Enquiries Inbox",
        href: "/admin/enquiries",
        iconName: "Inbox",
      },
    ],
  },
  {
    groupName: "SETTINGS",
    items: [
      {
        title: "SEO Management",
        href: "/admin/seo",
        iconName: "Search",
        badge: "Phase 6",
      },
      {
        title: "Navigation",
        href: "/admin/settings/navigation",
        iconName: "Compass",
      },
      {
        title: "Site Information",
        href: "/admin/settings/site",
        iconName: "Globe",
      },
      {
        title: "Admin Users",
        href: "/admin/users",
        iconName: "Users",
        badge: "Phase 7",
      },
    ],
  },
];

interface AdminSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({
  mobileOpen,
  onCloseMobile,
}) => {
  const pathname = usePathname();
  const [userRole, setUserRole] = useState<AdminRole>("SUPER_ADMIN");
  const [userName, setUserName] = useState<string>("Administrator");

  useEffect(() => {
    fetch("/api/admin/session")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.authenticated && data?.user) {
          setUserRole(data.user.role);
          setUserName(data.user.name);
        }
      })
      .catch(() => {});
  }, []);

  const getNavIcon = (iconName: string) => {
    switch (iconName) {
      case "LayoutDashboard":
        return <LayoutDashboard className="w-4 h-4" />;
      case "FileText":
        return <FileText className="w-4 h-4" />;
      case "Phone":
        return <Phone className="w-4 h-4" />;
      case "Layers":
        return <Layers className="w-4 h-4" />;
      case "Wrench":
        return <Wrench className="w-4 h-4" />;
      case "Zap":
        return <Zap className="w-4 h-4" />;
      case "BatteryCharging":
        return <BatteryCharging className="w-4 h-4" />;
      case "Scissors":
        return <Scissors className="w-4 h-4" />;
      case "ShieldCheck":
        return <ShieldCheck className="w-4 h-4" />;
      case "ImageIcon":
        return <ImageIcon className="w-4 h-4" />;
      case "FolderKanban":
        return <FolderKanban className="w-4 h-4" />;
      case "Inbox":
        return <Inbox className="w-4 h-4" />;
      case "Search":
        return <Search className="w-4 h-4" />;
      case "Settings":
        return <Settings className="w-4 h-4" />;
      case "Compass":
        return <Compass className="w-4 h-4" />;
      case "Globe":
        return <Globe className="w-4 h-4" />;
      case "Users":
        return <Users className="w-4 h-4" />;
      default:
        return <ShieldCheck className="w-4 h-4" />;
    }
  };

  const SidebarContent = (
    <div className="h-full flex flex-col justify-between bg-white border-r border-slate-200 w-64 select-none">
      <div>
        {/* Admin Brand Header — Clean Logo matching User Navbar */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <Link
            href="/admin/dashboard"
            onClick={onCloseMobile}
            className="flex items-center gap-2.5 group"
          >
            <img
              src="/images/logo.png"
              alt="Next Power System Logo"
              className="h-9 max-h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
            />
            <div>
              <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-orange-600">
                ADMIN CMS
              </div>
              <div className="text-xs font-bold text-[#0F172A]">
                Next Power System
              </div>
            </div>
          </Link>

          {/* Mobile Close Button */}
          <button
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Close Sidebar Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grouped Navigation Links (Filtered by Role Permissions) */}
        <div className="px-3 py-4 space-y-5 overflow-y-auto max-h-[calc(100vh-140px)]">
          {adminNavGroupsData.map((group) => {
            const visibleItems = group.items.filter((item) =>
              canAccessRoute(userRole, item.href)
            );

            if (visibleItems.length === 0) return null;

            return (
              <div key={group.groupName} className="space-y-1">
                <div className="px-3 text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400">
                  {group.groupName}
                </div>
                <nav className="space-y-0.5 pt-1">
                  {visibleItems.map((item) => {
                    const isActive =
                      pathname === item.href ||
                      (item.href !== "/admin/dashboard" && pathname.startsWith(item.href));

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        onClick={onCloseMobile}
                        className={cn(
                          "group flex items-center justify-between px-3 py-2 text-xs font-medium rounded-xl transition-all",
                          isActive
                            ? "bg-orange-50/80 text-[#F97316] font-semibold border-r-2 border-[#F97316] shadow-2xs"
                            : "text-slate-600 hover:text-[#0F172A] hover:bg-slate-50"
                        )}
                      >
                        <div className="flex items-center gap-2.5">
                          <span
                            className={cn(
                              "transition-colors",
                              isActive ? "text-[#F97316]" : "text-slate-400 group-hover:text-slate-600"
                            )}
                          >
                            {getNavIcon(item.iconName)}
                          </span>
                          <span>{item.title}</span>
                        </div>

                        {/* Badges / Phase Labels */}
                        {item.badge && (
                          <span className="px-1.5 py-0.5 text-[10px] font-mono font-bold rounded-md bg-orange-100 text-orange-800">
                            {item.badge}
                          </span>
                        )}
                        {item.phaseLabel && !item.badge && (
                          <span className="px-1.5 py-0.5 text-[9px] font-mono rounded-md bg-slate-100 text-slate-400 group-hover:text-slate-600">
                            {item.phaseLabel}
                          </span>
                        )}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sidebar Footer Metadata */}
      <div className="p-4 border-t border-slate-100 bg-slate-50/50 text-[11px] text-slate-400 space-y-0.5">
        <div className="font-semibold text-slate-600 truncate">{userName}</div>
        <div className="font-mono text-[10px] text-orange-600 font-bold">{userRole}</div>
        <div className="font-mono text-[10px]">Phase 7 RBAC Active</div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <aside className="hidden lg:block fixed inset-y-0 left-0 z-30 w-64 shadow-xs">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer Overlay & Sliding Panel */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop Blur */}
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs transition-opacity"
            aria-hidden="true"
          />

          {/* Drawer Content */}
          <div className="relative z-10 flex-1 max-w-xs w-full bg-white shadow-2xl">
            {SidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
