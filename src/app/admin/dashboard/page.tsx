import React from "react";
import Link from "next/link";
import { AdminStatCard } from "@/components/admin/AdminStatCard";
import { ContentRepository } from "@/lib/cms/cmsRepository";
import {
  Inbox,
  Image as ImageIcon,
  FileText,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Sparkles,
} from "lucide-react";

export const metadata = {
  title: "Dashboard | Next Power System Admin CMS",
  description: "Administrative dashboard for Next Power System content management.",
};

export default async function AdminDashboardPage() {
  const enquiryCounts = await ContentRepository.getEnquiryCounts();
  const galleryItems = await ContentRepository.getGalleryItems();
  const totalGalleryCount = galleryItems.length;
  const totalPublishedPages = 8;
  const totalDivisionsCount = 4;

  const recentEnquiries = (await ContentRepository.getEnquiries({ page: 1, limit: 3 })).items;

  const quickActions = [
    {
      title: "View Customer Enquiries",
      description: "Review incoming client contact requests",
      href: "/admin/enquiries",
      icon: Inbox,
      phaseLabel: "Phase 5 Active",
      accent: "purple",
    },
    {
      title: "Media Library & Uploads",
      description: "Manage central website imagery",
      href: "/admin/media",
      icon: ImageIcon,
      phaseLabel: "Phase 4 Active",
      accent: "cyan",
    },
    {
      title: "Manage Business Divisions",
      description: "Update Telecom, EV, UPS & Garments content",
      href: "/admin/content/divisions",
      icon: Layers,
      phaseLabel: "Phase 3 Active",
      accent: "emerald",
    },
    {
      title: "Edit Website Content",
      description: "Modify homepage, about, and site settings",
      href: "/admin/content/homepage",
      icon: FileText,
      phaseLabel: "Phase 2 Active",
      accent: "orange",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-[#F97316] text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PHASE 5 ENQUIRIES CMS ACTIVE</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
            Welcome, Dhanraj R.N.
          </h2>

          <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-normal">
            Next Power System corporate content & enquiries portal is active. Review real-time visitor enquiries and manage business content below.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 relative z-10">
          <Link
            href="/admin/enquiries"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0F172A] hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors"
          >
            <Inbox className="w-4 h-4 text-orange-400" />
            <span>View Enquiries ({enquiryCounts.newCount} New)</span>
          </Link>
        </div>
      </div>

      {/* Overview Stat Cards Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-[#0F172A] tracking-tight">
            System Overview Metrics
          </h3>
          <span className="text-xs font-mono text-slate-400">Real-time data</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <AdminStatCard
            title="Total Enquiries"
            value={enquiryCounts.total || enquiryCounts.all || 0}
            description={`${enquiryCounts.newCount || enquiryCounts.new || 0} new pending response`}
            icon={Inbox}
            accentColor="purple"
            badgeText={(enquiryCounts.newCount || enquiryCounts.new || 0) > 0 ? "New Inbox" : "Synced"}
          />

          <AdminStatCard
            title="Gallery Items"
            value={totalGalleryCount}
            description="Published division media"
            icon={ImageIcon}
            accentColor="cyan"
            badgeText="Active"
          />

          <AdminStatCard
            title="Published Pages"
            value={totalPublishedPages}
            description="Public site routes online"
            icon={FileText}
            accentColor="emerald"
            badgeText="100% Live"
          />

          <AdminStatCard
            title="Business Divisions"
            value={totalDivisionsCount}
            description="Core operational pillars"
            icon={Layers}
            accentColor="orange"
            badgeText="Configured"
          />
        </div>
      </div>

      {/* Dashboard Main Grid: Recent Enquiries & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Enquiries */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xs space-y-4 flex flex-col justify-between">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="space-y-0.5">
              <h3 className="text-base font-extrabold text-[#0F172A] tracking-tight">
                Recent Customer Enquiries
              </h3>
              <p className="text-xs text-slate-500 font-normal">
                Incoming consultation requests from clients and site visitors
              </p>
            </div>
            <Link
              href="/admin/enquiries"
              className="text-xs font-semibold text-[#F97316] hover:text-orange-700 flex items-center gap-1"
            >
              <span>View All Inbox</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {recentEnquiries.map((enquiry) => (
              <div key={enquiry.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-xs text-[#0F172A]">{enquiry.name}</div>
                  <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded-md bg-orange-100 text-orange-800">
                    {enquiry.divisionLabel}
                  </span>
                </div>
                <p className="text-xs text-slate-600 line-clamp-1">{enquiry.message}</p>
              </div>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 font-mono">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" />
              <span>Repository Persistence Active</span>
            </span>
            <span>Phase 5 Enquiry Inbox</span>
          </div>
        </div>

        {/* Right Column: Quick Action Grid & System Status */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-2xs space-y-4">
            <div className="space-y-0.5 pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-[#0F172A] tracking-tight">
                CMS Quick Actions
              </h3>
              <p className="text-xs text-slate-500 font-normal">
                Shortcuts to active content management modules
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {quickActions.map((action) => {
                const Icon = action.icon;
                return (
                  <Link
                    key={action.title}
                    href={action.href}
                    className="p-3.5 rounded-2xl border border-slate-200 hover:border-orange-300 bg-slate-50/50 hover:bg-orange-50/40 transition-all group flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white border border-slate-200 group-hover:border-orange-200 text-slate-700 group-hover:text-[#F97316] transition-colors shadow-2xs">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#F97316] transition-colors">
                          {action.title}
                        </div>
                        <div className="text-[11px] text-slate-500 font-normal">
                          {action.description}
                        </div>
                      </div>
                    </div>

                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded-md bg-slate-200/80 text-slate-700 group-hover:bg-orange-100 group-hover:text-orange-800 transition-colors">
                      {action.phaseLabel}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>

          {/* System Architecture Roadmap */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
              <Sparkles className="w-4 h-4 text-purple-600" />
              <span>CMS Architecture Progress</span>
            </div>

            <ul className="space-y-2 text-xs text-slate-600 font-normal">
              <li className="flex items-center gap-2 text-emerald-700 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Phase 1-4: Auth, CMS, Media (100% Complete)</span>
              </li>
              <li className="flex items-center gap-2 text-emerald-700 font-semibold">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Phase 5: Enquiries Inbox (100% Active)</span>
              </li>
              <li className="flex items-center gap-2 text-slate-500">
                <span className="w-3.5 h-3.5 rounded-full border border-slate-300 flex items-center justify-center text-[9px] font-mono shrink-0">6</span>
                <span>Phase 6: Advanced SEO Editor</span>
              </li>
              <li className="flex items-center gap-2 text-slate-500">
                <span className="w-3.5 h-3.5 rounded-full border border-slate-300 flex items-center justify-center text-[9px] font-mono shrink-0">7</span>
                <span>Phase 7: Admin User Management</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
