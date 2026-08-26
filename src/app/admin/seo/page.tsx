"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { MediaSelector } from "@/components/admin/MediaSelector";
import { SEOSettingsItem } from "@/lib/cms/cmsTypes";
import { Search, Save, Eye, AlertTriangle, CheckCircle, Globe, Share2, Upload } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminSEOPage() {
  const [seoList, setSeoList] = useState<SEOSettingsItem[]>([]);
  const [selectedKey, setSelectedKey] = useState<string>("home");
  const [formData, setFormData] = useState<SEOSettingsItem | null>(null);

  const [mediaSelectorOpen, setMediaSelectorOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/admin/cms/seo")
      .then((res) => (res.ok ? res.json() : null))
      .then((result) => {
        if (active && result?.data) {
          setSeoList(result.data);
          const match = result.data.find((item: SEOSettingsItem) => item.pageKey === selectedKey);
          if (match) setFormData(match);
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedKey]);

  const handlePageSelect = (key: string) => {
    setSelectedKey(key);
    const match = seoList.find((item) => item.pageKey === key);
    if (match) setFormData(match);
    setMessage(null);
  };

  const handleSave = async () => {
    if (!formData) return;
    setSaving(true);
    setMessage(null);

    try {
      const res = await fetch("/api/admin/cms/seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pageKey: formData.pageKey, updatedData: formData }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setMessage({ type: "success", text: result.message });
        setSeoList(seoList.map((item) => (item.pageKey === formData.pageKey ? result.data : item)));
      } else {
        setMessage({ type: "error", text: result.message || "Failed to update SEO settings." });
      }
    } catch {
      setMessage({ type: "error", text: "Network error occurred." });
    } finally {
      setSaving(false);
    }
  };

  if (loading || !formData) {
    return (
      <div className="p-12 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Page SEO Suite...</div>
      </div>
    );
  }

  const titleLen = (formData.title || formData.metaTitle || "").length;
  const descLen = (formData.description || formData.metaDescription || "").length;

  const isTitleIdeal = titleLen >= 30 && titleLen <= 60;
  const isDescIdeal = descLen >= 120 && descLen <= 160;

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Search Engine Optimization (SEO) & Social Meta Suite"
        description="Configure page-level titles, meta descriptions, Open Graph preview tags, canonical paths, and Google search indexing controls."
        badgeText="PHASE 6 SEO"
        badgeVariant="orange"
        icon={Search}
      />

      {/* PAGE SELECTOR TABS */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-2xs space-y-3">
        <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">
          Select Public Page to Manage
        </div>

        <div className="flex flex-wrap gap-2">
          {seoList.map((item) => {
            const isSelected = item.pageKey === selectedKey;
            return (
              <button
                key={item.pageKey}
                onClick={() => handlePageSelect(item.pageKey)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                  isSelected
                    ? "bg-[#0F172A] text-white shadow-xs"
                    : "bg-slate-100 hover:bg-slate-200 text-slate-700"
                }`}
              >
                {item.pageName}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: SEO FORM EDITORS */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div>
              <h3 className="text-lg font-extrabold text-[#0F172A]">{formData.pageName} SEO Settings</h3>
              <div className="text-xs font-mono text-slate-400">Canonical: {formData.canonicalPath}</div>
            </div>

            <Button onClick={handleSave} disabled={saving} variant="primary" size="sm" className="rounded-xl font-semibold shadow-md">
              <Save className="w-4 h-4 mr-1.5" />
              {saving ? "Saving..." : "Save Page SEO"}
            </Button>
          </div>

          {message && (
            <div
              className={`p-3.5 rounded-2xl text-xs font-semibold flex items-center gap-2 ${
                message.type === "success"
                  ? "bg-emerald-50 text-emerald-800 border border-emerald-200"
                  : "bg-rose-50 text-rose-800 border border-rose-200"
              }`}
            >
              {message.type === "success" ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <AlertTriangle className="w-4 h-4 text-rose-600" />}
              <span>{message.text}</span>
            </div>
          )}

          {/* SEO Title & Description */}
          <div className="space-y-4">
            <AdminFormField
              label="SEO Page Title"
              required
              helperText={`Recommended length: 30–60 characters (Current: ${titleLen})`}
            >
              <div className="space-y-1">
                <AdminInput
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
                {!isTitleIdeal && (
                  <div className="text-[10px] font-mono text-amber-700 font-semibold flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                    <span>
                      {titleLen < 30 ? "Title is shorter than recommended (30-60 chars)." : "Title is longer than recommended (30-60 chars)."}
                    </span>
                  </div>
                )}
              </div>
            </AdminFormField>

            <AdminFormField
              label="Meta Description"
              required
              helperText={`Recommended length: 120–160 characters (Current: ${descLen})`}
            >
              <div className="space-y-1">
                <AdminTextarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                {!isDescIdeal && (
                  <div className="text-[10px] font-mono text-amber-700 font-semibold flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                    <span>
                      {descLen < 120
                        ? "Meta description is shorter than recommended (120-160 chars)."
                        : "Meta description is longer than recommended (120-160 chars)."}
                    </span>
                  </div>
                )}
              </div>
            </AdminFormField>

            <AdminFormField label="Canonical Route Path" required>
              <AdminInput
                value={formData.canonicalPath}
                onChange={(e) => setFormData({ ...formData, canonicalPath: e.target.value })}
              />
            </AdminFormField>
          </div>

          {/* Open Graph & Social Sharing */}
          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Share2 className="w-4 h-4 text-orange-600" />
              <span>Open Graph & Social Preview Tags</span>
            </div>

            <AdminFormField label="OG Social Title">
              <AdminInput
                value={formData.ogTitle}
                onChange={(e) => setFormData({ ...formData, ogTitle: e.target.value })}
              />
            </AdminFormField>

            <AdminFormField label="OG Social Description">
              <AdminTextarea
                rows={2}
                value={formData.ogDescription}
                onChange={(e) => setFormData({ ...formData, ogDescription: e.target.value })}
              />
            </AdminFormField>

            <AdminFormField label="OG Image Asset Reference">
              <div className="flex items-center gap-3">
                <AdminInput
                  value={formData.ogImage}
                  onChange={(e) => setFormData({ ...formData, ogImage: e.target.value })}
                  className="flex-1"
                />
                <Button
                  onClick={() => setMediaSelectorOpen(true)}
                  variant="outline"
                  size="sm"
                  className="rounded-xl font-semibold text-xs shrink-0"
                >
                  <Upload className="w-3.5 h-3.5 mr-1 text-orange-600" />
                  Select Image
                </Button>
              </div>
            </AdminFormField>
          </div>

          {/* Indexing Controls */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <div className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-cyan-600" />
              <span>Search Crawler Indexing Controls</span>
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.robotsIndex}
                  onChange={(e) => setFormData({ ...formData, robotsIndex: e.target.checked })}
                  className="w-4 h-4 text-orange-600 rounded-md focus:ring-orange-500"
                />
                <span className="text-xs font-bold text-slate-800">Index Page (robots: index)</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.robotsFollow}
                  onChange={(e) => setFormData({ ...formData, robotsFollow: e.target.checked })}
                  className="w-4 h-4 text-orange-600 rounded-md focus:ring-orange-500"
                />
                <span className="text-xs font-bold text-slate-800">Follow Links (robots: follow)</span>
              </label>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: REAL-TIME PREVIEW SNIPPETS */}
        <div className="lg:col-span-5 space-y-6">
          {/* Google Search Result Preview */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              <Eye className="w-4 h-4 text-purple-600" />
              <span>Google Search Result Snippet Preview</span>
            </div>

            <div className="p-4 bg-white border border-slate-200 rounded-2xl space-y-1 shadow-2xs">
              <div className="text-xs text-slate-500 truncate font-sans">
                https://nextpowersystem.com{formData.canonicalPath === "/" ? "" : formData.canonicalPath}
              </div>
              <div className="text-base font-semibold text-[#1a0dab] hover:underline cursor-pointer truncate font-sans">
                {formData.title}
              </div>
              <div className="text-xs text-slate-600 line-clamp-2 leading-relaxed font-sans">
                {formData.description}
              </div>
            </div>
          </div>

          {/* Social Media Share Preview */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
              <Share2 className="w-4 h-4 text-orange-600" />
              <span>Social Media Preview Card (OG)</span>
            </div>

            <div className="rounded-2xl border border-slate-200 overflow-hidden bg-slate-50 shadow-2xs space-y-0">
              <div className="relative aspect-4/3 w-full bg-slate-200 overflow-hidden">
                <img
                  src={formData.ogImage || "/images/hero-telecom.jpg"}
                  alt={formData.ogTitle}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-4 bg-white border-t border-slate-200 space-y-1">
                <div className="text-[10px] font-mono text-slate-400 uppercase tracking-wider">NEXTPOWERSYSTEM.COM</div>
                <div className="text-xs font-bold text-[#0F172A] truncate">{formData.ogTitle || formData.title}</div>
                <div className="text-[11px] text-slate-500 line-clamp-2">{formData.ogDescription || formData.description}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* MEDIA SELECTOR MODAL */}
      <MediaSelector
        isOpen={mediaSelectorOpen}
        onClose={() => setMediaSelectorOpen(false)}
        onSelect={(media) => {
          setFormData({ ...formData, ogImage: media.url });
        }}
        selectedMediaId={formData.ogImage}
      />
    </div>
  );
}
