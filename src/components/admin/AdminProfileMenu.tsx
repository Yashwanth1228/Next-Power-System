"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AdminUser } from "@/types/admin";
import { LogOut, User as UserIcon, Shield, ChevronDown } from "lucide-react";

interface AdminProfileMenuProps {
  user: AdminUser;
}

export const AdminProfileMenu: React.FC<AdminProfileMenuProps> = ({ user }) => {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await fetch("/api/admin/logout", { method: "POST" });
      router.push("/admin/login");
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 p-1.5 pl-2.5 rounded-full hover:bg-slate-100 transition-colors border border-slate-200 bg-white cursor-pointer"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold font-mono">
          {user.name ? user.name.charAt(0) : "A"}
        </div>
        <div className="hidden sm:block text-left pr-1">
          <div className="text-xs font-bold text-[#0F172A] leading-none">
            {user.name}
          </div>
          <div className="text-[10px] text-slate-500 leading-tight mt-0.5">
            {user.roleTitle || "Super Admin"}
          </div>
        </div>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 space-y-1">
          {/* User Details Header */}
          <div className="p-3 bg-slate-50 rounded-xl space-y-1 border border-slate-100 mb-1">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <UserIcon className="w-3.5 h-3.5 text-orange-600" />
              <span>{user.name}</span>
            </div>
            <div className="text-xs text-slate-500 font-mono truncate pl-5">
              {user.email}
            </div>
            <div className="pt-1 flex items-center gap-1 text-[10px] font-mono text-orange-600 uppercase font-semibold pl-5">
              <Shield className="w-3 h-3" />
              <span>{user.roleTitle || user.role}</span>
            </div>
          </div>

          {/* Logout Action */}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center gap-2 px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-xl transition-colors disabled:opacity-50 cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-rose-600" />
            <span>{loggingOut ? "Logging out..." : "Sign Out"}</span>
          </button>
        </div>
      )}
    </div>
  );
};
