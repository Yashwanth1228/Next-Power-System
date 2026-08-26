"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminSearch } from "@/components/admin/AdminSearch";
import { AdminFilter } from "@/components/admin/AdminFilter";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { EnquiryDetailModal } from "@/components/admin/EnquiryDetailModal";
import { Enquiry, EnquiryCounts, EnquiryStatus, EnquiryPriority } from "@/lib/cms/cmsTypes";
import { Inbox, ChevronLeft, ChevronRight, Eye } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [counts, setCounts] = useState<EnquiryCounts>({ total: 0, newCount: 0, inProgressCount: 0, highPriorityCount: 0 });
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [divisionFilter, setDivisionFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");

  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);

  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchEnquiries = async () => {
    try {
      const query = new URLSearchParams({
        search: searchQuery,
        status: statusFilter,
        division: divisionFilter,
        priority: priorityFilter,
        page: page.toString(),
        limit: "20",
      });

      const res = await fetch(`/api/admin/enquiries?${query.toString()}`);
      if (res.ok) {
        const result = await res.json();
        setEnquiries(result.data.items);
        setTotalCount(result.data.total);
        setTotalPages(result.data.totalPages);
        setCounts(result.data.counts);
      }
    } catch {
      // Error handling
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const query = new URLSearchParams({
      search: searchQuery,
      status: statusFilter,
      division: divisionFilter,
      priority: priorityFilter,
      page: page.toString(),
      limit: "20",
    });

    fetch(`/api/admin/enquiries?${query.toString()}`)
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (active && result?.data) {
          setEnquiries(result.data.items);
          setTotalCount(result.data.total);
          setTotalPages(result.data.totalPages);
          setCounts(result.data.counts);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [searchQuery, statusFilter, divisionFilter, priorityFilter, page]);

  const handleUpdateStatus = async (id: string, status: EnquiryStatus) => {
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "updateStatus", id, status }),
      });
      if (res.ok) {
        const result = await res.json();
        if (selectedEnquiry?.id === id) setSelectedEnquiry(result.data);
        fetchEnquiries();
      }
    } catch {
      // Error handling
    }
  };

  const handleUpdatePriority = async (id: string, priority: EnquiryPriority) => {
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "updatePriority", id, priority }),
      });
      if (res.ok) {
        const result = await res.json();
        if (selectedEnquiry?.id === id) setSelectedEnquiry(result.data);
        fetchEnquiries();
      }
    } catch {
      // Error handling
    }
  };

  const handleAddNote = async (id: string, noteText: string) => {
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "addNote", id, noteText }),
      });
      if (res.ok) {
        const result = await res.json();
        if (selectedEnquiry?.id === id) setSelectedEnquiry(result.data);
        fetchEnquiries();
      }
    } catch {
      // Error handling
    }
  };

  const handleArchive = async (id: string) => {
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "archive", id }),
      });
      if (res.ok) {
        setSelectedEnquiry(null);
        fetchEnquiries();
      }
    } catch {
      // Error handling
    }
  };

  const getPriorityBadge = (priority: EnquiryPriority) => {
    switch (priority) {
      case "urgent":
        return <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-rose-100 text-rose-800 rounded-md">URGENT</span>;
      case "high":
        return <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-orange-100 text-orange-800 rounded-md">HIGH</span>;
      case "low":
        return <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-slate-100 text-slate-600 rounded-md">LOW</span>;
      default:
        return <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-blue-100 text-blue-800 rounded-md">NORMAL</span>;
    }
  };

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Contact Enquiries & Customer Communication"
        description="Review visitor inquiries submitted through the website, update consultation statuses, track priorities, and add internal administrative notes."
        badgeText="PHASE 5 CMS"
        badgeVariant="orange"
        icon={Inbox}
      />

      {/* METRIC CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs space-y-1">
          <div className="text-xs font-mono font-semibold text-slate-400 uppercase">Total Received</div>
          <div className="text-2xl font-black text-[#0F172A]">{counts.total}</div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs space-y-1">
          <div className="text-xs font-mono font-semibold text-orange-600 uppercase flex items-center justify-between">
            <span>New Enquiries</span>
            {(counts.newCount || counts.new || 0) > 0 && (
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
            )}
          </div>
          <div className="text-2xl font-black text-[#0F172A]">{counts.newCount || counts.new || 0}</div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs space-y-1">
          <div className="text-xs font-mono font-semibold text-cyan-600 uppercase">In Progress</div>
          <div className="text-2xl font-black text-[#0F172A]">{counts.inProgressCount}</div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs space-y-1">
          <div className="text-xs font-mono font-semibold text-rose-600 uppercase">High Priority</div>
          <div className="text-2xl font-black text-[#0F172A]">{counts.highPriorityCount}</div>
        </div>
      </div>

      {/* CONTROLS BAR */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-2xs space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <AdminSearch
            value={searchQuery}
            onChange={(q) => {
              setSearchQuery(q);
              setPage(1);
            }}
            placeholder="Search name, email, company..."
            className="w-full"
          />

          <AdminFilter
            value={statusFilter}
            onChange={(s) => {
              setStatusFilter(s);
              setPage(1);
            }}
            options={[
              { label: "All Statuses", value: "all" },
              { label: "NEW", value: "new" },
              { label: "CONTACTED", value: "contacted" },
              { label: "IN PROGRESS", value: "in_progress" },
              { label: "RESOLVED", value: "resolved" },
              { label: "ARCHIVED", value: "archived" },
            ]}
            className="w-full"
          />

          <AdminFilter
            value={divisionFilter}
            onChange={(d) => {
              setDivisionFilter(d);
              setPage(1);
            }}
            options={[
              { label: "All Divisions", value: "all" },
              { label: "Telecom Services", value: "telecom" },
              { label: "EV Conversion", value: "ev" },
              { label: "UPS Solutions", value: "ups" },
              { label: "Tailored Garments", value: "garments" },
              { label: "General Enquiry", value: "general" },
            ]}
            className="w-full"
          />

          <AdminFilter
            value={priorityFilter}
            onChange={(p) => {
              setPriorityFilter(p);
              setPage(1);
            }}
            options={[
              { label: "All Priorities", value: "all" },
              { label: "URGENT", value: "urgent" },
              { label: "HIGH", value: "high" },
              { label: "NORMAL", value: "normal" },
              { label: "LOW", value: "low" },
            ]}
            className="w-full"
          />
        </div>
      </div>

      {/* ENQUIRY TABLE / LIST */}
      {loading ? (
        <div className="p-12 text-center bg-white rounded-3xl border border-slate-200 space-y-3">
          <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
          <div className="text-xs text-slate-500 font-mono">Loading Enquiries Inbox...</div>
        </div>
      ) : enquiries.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <Inbox className="w-12 h-12 text-slate-300 mx-auto" />
          <div className="text-sm font-bold text-slate-700">No enquiries found</div>
          <p className="text-xs text-slate-400">
            New enquiries submitted through the website will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Desktop Table View */}
          <div className="hidden md:block bg-white rounded-3xl border border-slate-200 shadow-2xs overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                  <th className="py-3.5 px-5">Visitor Name</th>
                  <th className="py-3.5 px-4">Division</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4">Priority</th>
                  <th className="py-3.5 px-4">Date Received</th>
                  <th className="py-3.5 px-5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs">
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id} className="hover:bg-slate-50/80 transition-colors group">
                    <td className="py-4 px-5">
                      <div className="font-bold text-[#0F172A]">{enquiry.name}</div>
                      <div className="text-[11px] font-mono text-slate-400">{enquiry.email}</div>
                    </td>

                    <td className="py-4 px-4">
                      <span className="px-2.5 py-1 rounded-xl bg-slate-100 font-mono text-[10px] font-bold text-slate-700 uppercase">
                        {enquiry.divisionLabel}
                      </span>
                    </td>

                    <td className="py-4 px-4">
                      <AdminStatusBadge status={enquiry.status} />
                    </td>

                    <td className="py-4 px-4">{getPriorityBadge(enquiry.priority)}</td>

                    <td className="py-4 px-4 font-mono text-slate-500 text-[11px]">
                      {new Date(enquiry.createdAt).toLocaleDateString()}
                    </td>

                    <td className="py-4 px-5 text-right">
                      <Button
                        onClick={() => setSelectedEnquiry(enquiry)}
                        variant="outline"
                        size="sm"
                        className="rounded-xl font-semibold text-xs"
                      >
                        <Eye className="w-3.5 h-3.5 mr-1 text-orange-600" />
                        Inspect
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Card View */}
          <div className="md:hidden space-y-3">
            {enquiries.map((enquiry) => (
              <div key={enquiry.id} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <div className="font-bold text-sm text-[#0F172A]">{enquiry.name}</div>
                  <AdminStatusBadge status={enquiry.status} />
                </div>

                <div className="text-xs text-slate-600 font-mono space-y-1">
                  <div>{enquiry.email}</div>
                  <div>Division: {enquiry.divisionLabel}</div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  {getPriorityBadge(enquiry.priority)}
                  <Button
                    onClick={() => setSelectedEnquiry(enquiry)}
                    variant="outline"
                    size="sm"
                    className="rounded-xl font-semibold text-xs"
                  >
                    Inspect Details
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination Bar */}
          {totalPages > 1 && (
            <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs flex items-center justify-between text-xs">
              <div className="text-slate-500 font-mono">
                Showing Page <span className="font-bold text-slate-800">{page}</span> of{" "}
                <span className="font-bold text-slate-800">{totalPages}</span> ({totalCount} total)
              </div>

              <div className="flex items-center gap-2">
                <button
                  disabled={page <= 1}
                  onClick={() => setPage(page - 1)}
                  className="p-2 border border-slate-200 rounded-xl font-bold text-slate-600 disabled:opacity-40"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  disabled={page >= totalPages}
                  onClick={() => setPage(page + 1)}
                  className="p-2 border border-slate-200 rounded-xl font-bold text-slate-600 disabled:opacity-40"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* DETAIL INSPECTOR MODAL */}
      <EnquiryDetailModal
        enquiry={selectedEnquiry}
        onClose={() => setSelectedEnquiry(null)}
        onUpdateStatus={handleUpdateStatus}
        onUpdatePriority={handleUpdatePriority}
        onAddNote={handleAddNote}
        onArchive={handleArchive}
      />
    </div>
  );
}
