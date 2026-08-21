"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminToggle } from "@/components/admin/AdminToggle";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { AboutPageContentData } from "@/lib/cms/cmsTypes";
import { FileText, UserCheck } from "lucide-react";

export default function AdminAboutContentPage() {
  const [formData, setFormData] = useState<AboutPageContentData | null>(null);
  const [initialData, setInitialData] = useState<AboutPageContentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch("/api/admin/cms/about");
        if (res.ok) {
          const result = await res.json();
          setFormData(result.data);
          setInitialData(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load About page CMS data.");
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  const isDirty = JSON.stringify(formData) !== JSON.stringify(initialData);

  const handleSave = async () => {
    if (!formData) return;
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/about", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setInitialData(JSON.parse(JSON.stringify(result.data)));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(result.message || "Save operation failed.");
      }
    } catch {
      setSaveError("Network error while saving About page content.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (initialData) {
      setFormData(JSON.parse(JSON.stringify(initialData)));
      setSaveError("");
      setSaveSuccess(false);
    }
  };

  if (loading || !formData) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading About Page CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="About Page Content Management"
        description="Manage the company overview, corporate vision, mission statements, and leadership spotlight for Owner Dhanraj R.N."
        badgeText="PHASE 2 CMS"
        badgeVariant="orange"
        icon={FileText}
      />

      {/* SECTION 1: ABOUT INTRO */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="space-y-1 pb-4 border-b border-slate-100">
          <h3 className="text-lg font-extrabold text-[#0F172A]">About Page Introduction</h3>
          <p className="text-xs text-slate-500 font-normal">
            Main header text and lead paragraph for the corporate About page.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <AdminFormField label="Section Eyebrow">
            <AdminInput
              value={formData.intro.eyebrow}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  intro: { ...formData.intro, eyebrow: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Main Heading">
            <AdminInput
              value={formData.intro.heading}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  intro: { ...formData.intro, heading: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Description">
            <AdminTextarea
              rows={3}
              value={formData.intro.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  intro: { ...formData.intro, description: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>
      </div>

      {/* SECTION 2: COMPANY OVERVIEW */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="space-y-1 pb-4 border-b border-slate-100">
          <h3 className="text-lg font-extrabold text-[#0F172A]">Corporate Overview</h3>
          <p className="text-xs text-slate-500 font-normal">
            Operational summary statement based on confirmed client scope.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <AdminFormField label="Overview Title">
            <AdminInput
              value={formData.overview.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, title: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Overview Description">
            <AdminTextarea
              rows={3}
              value={formData.overview.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, description: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>
      </div>

      {/* SECTION 3: VISION & MISSION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vision */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-[#0F172A]">Corporate Vision</h3>
            <AdminToggle
              label="Active"
              checked={formData.vision.active}
              onChange={(checked) =>
                setFormData({
                  ...formData,
                  vision: { ...formData.vision, active: checked },
                })
              }
            />
          </div>

          <AdminFormField label="Vision Title">
            <AdminInput
              value={formData.vision.heading}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vision: { ...formData.vision, heading: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Vision Statement">
            <AdminTextarea
              rows={3}
              value={formData.vision.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  vision: { ...formData.vision, description: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>

        {/* Mission */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-base font-extrabold text-[#0F172A]">Corporate Mission</h3>
            <AdminToggle
              label="Active"
              checked={formData.mission.active}
              onChange={(checked) =>
                setFormData({
                  ...formData,
                  mission: { ...formData.mission, active: checked },
                })
              }
            />
          </div>

          <AdminFormField label="Mission Title">
            <AdminInput
              value={formData.mission.heading}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  mission: { ...formData.mission, heading: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Mission Statement">
            <AdminTextarea
              rows={3}
              value={formData.mission.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  mission: { ...formData.mission, description: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>
      </div>

      {/* SECTION 4: LEADERSHIP SPOTLIGHT */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <UserCheck className="w-4 h-4 text-orange-600" />
              <h3 className="text-lg font-extrabold text-[#0F172A]">Corporate Leadership Spotlight</h3>
            </div>
            <p className="text-xs text-slate-500 font-normal">
              Official owner biography and leadership statement.
            </p>
          </div>

          <div className="px-2.5 py-1 rounded-md bg-orange-50 text-orange-700 font-mono text-[10px] font-bold uppercase">
            Confirmed Owner: Dhanraj R.N.
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminFormField label="Owner Name" required helperText="Confirmed Proprietor">
            <AdminInput
              value={formData.leadership.ownerName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  leadership: { ...formData.leadership, ownerName: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Designation">
            <AdminInput
              value={formData.leadership.designation}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  leadership: { ...formData.leadership, designation: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Leadership Biography" className="sm:col-span-2" helperText="Confirmed biographical statement for Dhanraj R.N.">
            <AdminTextarea
              rows={4}
              value={formData.leadership.biography}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  leadership: { ...formData.leadership, biography: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>
      </div>

      {/* Floating Save Bar */}
      <AdminSaveBar
        isDirty={isDirty}
        isSaving={saving}
        saveSuccess={saveSuccess}
        saveError={saveError}
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
