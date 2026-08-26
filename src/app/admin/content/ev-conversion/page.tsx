"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminToggle } from "@/components/admin/AdminToggle";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { EVConversionContentData } from "@/lib/cms/cmsTypes";
import { Zap, AlertCircle } from "lucide-react";

export default function AdminEVConversionPage() {
  const [formData, setFormData] = useState<EVConversionContentData | null>(null);
  const [initialData, setInitialData] = useState<EVConversionContentData | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/admin/cms/ev");
        if (res.ok) {
          const result = await res.json();
          setFormData(result.data);
          setInitialData(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load EV Conversion CMS data.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const isDirty = JSON.stringify(formData) !== JSON.stringify(initialData);

  const handleSave = async () => {
    if (!formData) return;
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/ev", {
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
      setSaveError("Network error while saving EV Conversion content.");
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
        <div className="text-xs text-slate-500 font-mono">Loading EV Conversion CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="EV Scooter Conversion Management"
        description="Manage overview content, conversion process steps, and technical specification placeholders for the petrol-to-electric scooter division."
        badgeText="PHASE 3 CMS"
        badgeVariant="orange"
        icon={Zap}
      />

      {/* SECTION 1: OVERVIEW */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="space-y-1 pb-4 border-b border-slate-100">
          <h3 className="text-lg font-extrabold text-[#0F172A]">EV Conversion Overview Copy</h3>
          <p className="text-xs text-slate-500 font-normal">
            Main title, summary, and primary call-to-action text.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5">
          <AdminFormField label="Section Heading" required>
            <AdminInput
              value={formData.overview.heading}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, heading: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Core Statement">
            <AdminInput
              value={formData.overview.statement}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, statement: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Summary Paragraph" required>
            <AdminTextarea
              rows={3}
              value={formData.overview.summary}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  overview: { ...formData.overview, summary: e.target.value },
                })
              }
            />
          </AdminFormField>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AdminFormField label="CTA Button Label">
              <AdminInput
                value={formData.overview.ctaText}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    overview: { ...formData.overview, ctaText: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="CTA Button Link">
              <AdminInput
                value={formData.overview.ctaLink}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    overview: { ...formData.overview, ctaLink: e.target.value },
                  })
                }
              />
            </AdminFormField>
          </div>
        </div>
      </div>

      {/* SECTION 2: CONVERSION PROCESS STEPS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="space-y-1 pb-4 border-b border-slate-100">
          <h3 className="text-lg font-extrabold text-[#0F172A]">Retrofit Process Steps</h3>
          <p className="text-xs text-slate-500 font-normal">
            Manage the sequential conversion steps (Assessment, Disassembly, Motor Integration, Testing).
          </p>
        </div>

        <div className="space-y-4">
          {(formData.processSteps || []).map((step: any, idx: number) => (
            <div key={step.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">
                    0{step.stepNumber}
                  </span>
                  <span className="text-sm font-bold text-[#0F172A]">{step.title}</span>
                </div>

                <AdminToggle
                  label="Active"
                  checked={step.active}
                  onChange={(checked) => {
                    const updated = [...formData.processSteps];
                    updated[idx] = { ...step, active: checked };
                    setFormData({ ...formData, processSteps: updated });
                  }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <AdminFormField label="Step Title">
                  <AdminInput
                    value={step.title}
                    onChange={(e) => {
                      const updated = [...formData.processSteps];
                      updated[idx] = { ...step, title: e.target.value };
                      setFormData({ ...formData, processSteps: updated });
                    }}
                  />
                </AdminFormField>

                <AdminFormField label="Description" className="sm:col-span-2">
                  <AdminTextarea
                    rows={2}
                    value={step.description}
                    onChange={(e) => {
                      const updated = [...formData.processSteps];
                      updated[idx] = { ...step, description: e.target.value };
                      setFormData({ ...formData, processSteps: updated });
                    }}
                  />
                </AdminFormField>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 3: TECHNICAL SPECIFICATION PLACEHOLDERS */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Technical Specifications Table</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage client specification placeholders. Unconfirmed items show pending status.
            </p>
          </div>

          <div className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
            <span>No Unconfirmed Specifications Invented</span>
          </div>
        </div>

        <div className="space-y-3">
          {(formData.specifications || []).map((spec: any, idx: number) => (
            <div key={spec.id} className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <div className="text-xs font-bold text-[#0F172A]">{spec.label}</div>
              <AdminInput
                value={spec.value}
                onChange={(e) => {
                  const updated = [...formData.specifications];
                  updated[idx] = { ...spec, value: e.target.value };
                  setFormData({ ...formData, specifications: updated });
                }}
              />
            </div>
          ))}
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
