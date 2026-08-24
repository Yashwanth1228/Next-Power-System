"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { AdminUser } from "@/types/admin";
import { defaultAdminUser } from "@/lib/auth";

export default function AdminLayoutClient({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<AdminUser>(defaultAdminUser);

  // Fetch verified session user payload
  useEffect(() => {
    async function checkSession() {
      try {
        const res = await fetch("/api/admin/session");
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated && data.user) {
            setCurrentUser(data.user);
          }
        }
      } catch {
        // Fallback to default user
      }
    }
    if (pathname !== "/admin/login") {
      checkSession();
    }
  }, [pathname]);

  // Isolate login page layout
  if (pathname === "/admin/login") {
    return (
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
        {children}
      </div>
    );
  }

  // Generate page title based on active route
  const getPageTitle = (path: string) => {
    switch (path) {
      case "/admin/dashboard":
        return "Dashboard Overview";
      case "/admin/content":
        return "Website Content Management";
      case "/admin/content/contact":
        return "Contact Page CMS";
      case "/admin/divisions":
        return "Business Divisions";
      case "/admin/services":
        return "Telecom & Technical Services";
      case "/admin/garments":
        return "Tailored Garments & Apparel";
      case "/admin/gallery":
        return "Media Gallery Management";
      case "/admin/media":
        return "Media Library";
      case "/admin/enquiries":
        return "Customer Enquiries";
      case "/admin/seo":
        return "SEO & Meta Management";
      case "/admin/settings":
        return "Site Configuration";
      case "/admin/users":
        return "Admin User Access Control";
      default:
        return "Admin Portal";
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col lg:flex-row">
      {/* Sidebar Navigation */}
      <AdminSidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      {/* Main Administrative Workspace */}
      <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
        <AdminHeader
          user={currentUser}
          pageTitle={getPageTitle(pathname)}
          onOpenMobileSidebar={() => setMobileSidebarOpen(true)}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
