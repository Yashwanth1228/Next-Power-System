"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminSearch } from "@/components/admin/AdminSearch";
import { AdminFilter } from "@/components/admin/AdminFilter";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { MediaDetailModal } from "@/components/admin/MediaDetailModal";
import { MediaSelector } from "@/components/admin/MediaSelector";
import { MediaAsset } from "@/lib/cms/cmsTypes";
import { FolderKanban, Upload, ImageIcon, Copy, Check, Eye } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminMediaLibraryPage() {
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [inspectingAsset, setInspectingAsset] = useState<MediaAsset | null>(null);
  const [uploadSelectorOpen, setUploadSelectorOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);

  const fetchAssets = async () => {
    try {
      const res = await fetch("/api/admin/media");
      if (res.ok) {
        const result = await res.json();
        setAssets(result.data);
      }
    } catch {
      // Handle error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    fetch("/api/admin/media")
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (active && result?.data) setAssets(result.data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredAssets = assets.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.altText.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleUpdateAsset = async (updated: MediaAsset) => {
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "update", id: updated.id, updatedData: updated }),
      });
      if (res.ok) {
        setAssets(assets.map((a) => (a.id === updated.id ? updated : a)));
        setInspectingAsset(null);
      }
    } catch {
      // Error handling
    }
  };

  const handleArchiveAsset = async (id: string) => {
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "archive", id }),
      });
      if (res.ok) {
        const result = await res.json();
        setAssets(assets.map((a) => (a.id === id ? result.data : a)));
        setInspectingAsset(null);
      }
    } catch {
      // Error handling
    }
  };

  const handleDeleteAsset = async (id: string) => {
    try {
      const res = await fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "delete", id }),
      });
      if (res.ok) {
        setAssets(assets.filter((a) => a.id !== id));
        setInspectingAsset(null);
      }
    } catch {
      // Error handling
    }
  };

  const handleCopyUrl = (e: React.MouseEvent, url: string, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (loading) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Central Media Library...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Central Media Library"
        description="Manage and reuse website images across Next Power System divisions, products, and gallery features."
        badgeText="PHASE 4 MEDIA"
        badgeVariant="orange"
        icon={FolderKanban}
      />

      {/* Controls Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <AdminSearch
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search media title, alt text, or filename..."
            className="w-full sm:w-80"
          />

          <AdminFilter
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { label: "All Categories", value: "all" },
              { label: "Corporate", value: "corporate" },
              { label: "Telecom", value: "telecom" },
              { label: "EV Conversion", value: "ev" },
              { label: "UPS Solutions", value: "ups" },
              { label: "Garments", value: "garments" },
              { label: "Homepage", value: "homepage" },
              { label: "About Page", value: "about" },
              { label: "Other", value: "other" },
            ]}
            className="w-full sm:w-44"
          />

          <AdminFilter
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { label: "All Statuses", value: "all" },
              { label: "Published", value: "published" },
              { label: "Archived", value: "archived" },
            ]}
            className="w-full sm:w-36"
          />
        </div>

        <Button
          onClick={() => setUploadSelectorOpen(true)}
          variant="primary"
          size="sm"
          className="rounded-xl font-semibold w-full md:w-auto shrink-0 shadow-md"
        >
          <Upload className="w-4 h-4 mr-2" />
          Upload Media
        </Button>
      </div>

      {/* Media Grid */}
      {filteredAssets.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <ImageIcon className="w-12 h-12 text-slate-300 mx-auto" />
          <div className="text-sm font-bold text-slate-700">No media assets found</div>
          <p className="text-xs text-slate-400">Try adjusting your filters or upload a new image asset.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredAssets.map((asset) => (
            <div
              key={asset.id}
              onClick={() => setInspectingAsset(asset)}
              className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs hover:border-slate-300 hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
            >
              <div className="space-y-3 p-3">
                {/* Fixed Aspect Ratio Thumbnail */}
                <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-slate-100 group">
                  <img
                    src={asset.url}
                    alt={asset.altText}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  <div className="absolute top-2 left-2">
                    <span className="px-2 py-0.5 text-[9px] font-mono font-bold uppercase rounded-md bg-slate-950/80 text-white backdrop-blur-xs">
                      {asset.category}
                    </span>
                  </div>

                  <div className="absolute top-2 right-2">
                    <AdminStatusBadge status={asset.status} />
                  </div>

                  <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="p-2 bg-white rounded-full text-slate-900 shadow-lg">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>
                </div>

                {/* Metadata */}
                <div className="space-y-1 px-1">
                  <h4 className="text-xs font-bold text-[#0F172A] truncate group-hover:text-orange-600 transition-colors">
                    {asset.title}
                  </h4>
                  <div className="text-[10px] font-mono text-slate-400 truncate">{asset.fileName}</div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px]">
                <span className="text-slate-400 font-mono text-[10px]">
                  {new Date(asset.createdAt).toLocaleDateString()}
                </span>

                <button
                  onClick={(e) => handleCopyUrl(e, asset.url, asset.id)}
                  className="p-1.5 text-slate-500 hover:text-orange-600 rounded-md transition-colors"
                  title="Copy URL"
                >
                  {copiedId === asset.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* INSPECT MODAL */}
      <MediaDetailModal
        asset={inspectingAsset}
        onClose={() => setInspectingAsset(null)}
        onUpdate={handleUpdateAsset}
        onArchive={handleArchiveAsset}
        onDelete={handleDeleteAsset}
      />

      {/* UPLOAD SELECTOR MODAL */}
      <MediaSelector
        isOpen={uploadSelectorOpen}
        onClose={() => setUploadSelectorOpen(false)}
        onSelect={(newAsset) => {
          fetchAssets();
          setInspectingAsset(newAsset);
        }}
      />
    </div>
  );
}
