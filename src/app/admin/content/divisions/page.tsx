"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminSelect } from "@/components/admin/AdminSelect";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { BusinessDivisionCMS, DivisionStatus } from "@/lib/cms/cmsTypes";
import { Layers, Edit2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminDivisionsCRUDPage() {
  const [divisions, setDivisions] = useState<BusinessDivisionCMS[]>([]);
  const [initialDivisions, setInitialDivisions] = useState<BusinessDivisionCMS[]>([]);
  const [editingDivision, setEditingDivision] = useState<BusinessDivisionCMS | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchDivisions() {
      try {
        const res = await fetch("/api/admin/cms/divisions");
        if (res.ok) {
          const result = await res.json();
          setDivisions(result.data);
          setInitialDivisions(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load business divisions.");
      } finally {
        setLoading(false);
      }
    }
    fetchDivisions();
  }, []);

  const isDirty = JSON.stringify(divisions) !== JSON.stringify(initialDivisions);

  const handleSaveAll = async () => {
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/divisions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(divisions),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setInitialDivisions(JSON.parse(JSON.stringify(result.data)));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(result.message || "Save operation failed.");
      }
    } catch {
      setSaveError("Network error while saving divisions.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setDivisions(JSON.parse(JSON.stringify(initialDivisions)));
    setSaveError("");
    setSaveSuccess(false);
  };

  const handleUpdateItem = (updatedItem: BusinessDivisionCMS) => {
    const newList = divisions.map((d) => (d.id === updatedItem.id ? updatedItem : d));
    setDivisions(newList);
    setEditingDivision(null);
  };

  if (loading) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Business Divisions CRUD...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Business Divisions Management"
        description="Manage descriptions, status (Published/Draft/Archived), and display ordering for the 4 core operational pillars."
        badgeText="PHASE 2 CMS"
        badgeVariant="orange"
        icon={Layers}
      />

      {/* Divisions List Grid */}
      <div className="grid grid-cols-1 gap-5">
        {divisions.map((division, index) => (
          <div
            key={division.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs space-y-4 hover:border-slate-300 transition-colors"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center">
                  0{index + 1}
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold text-[#0F172A]">{division.title}</h3>
                    <AdminStatusBadge status={division.status} />
                  </div>
                  <div className="text-xs font-mono text-slate-400 mt-0.5">
                    ID: {division.id} | Slug: /{division.slug}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Status Switcher */}
                <select
                  value={division.status}
                  onChange={(e) => {
                    const newStatus = e.target.value as DivisionStatus;
                    const newList = divisions.map((d) =>
                      d.id === division.id ? { ...d, status: newStatus } : d
                    );
                    setDivisions(newList);
                  }}
                  className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                  <option value="archived">Archived</option>
                </select>

                <Button
                  onClick={() => setEditingDivision({ ...division })}
                  variant="outline"
                  size="sm"
                  className="rounded-xl font-semibold text-xs"
                >
                  <Edit2 className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                  <span>Edit Division</span>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
              <div className="md:col-span-8 space-y-2">
                <div>
                  <span className="font-bold text-slate-700">Short Description: </span>
                  <span className="text-slate-600 font-normal">{division.shortDescription}</span>
                </div>
                <div>
                  <span className="font-bold text-slate-700">Full Overview: </span>
                  <span className="text-slate-500 font-normal leading-relaxed">{division.fullDescription}</span>
                </div>
              </div>

              <div className="md:col-span-4 p-3.5 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <div className="font-bold text-slate-800 text-[11px] uppercase tracking-wider font-mono">
                  Media & CTA Specs
                </div>
                <div>
                  <span className="text-slate-500">Image Ref: </span>
                  <span className="font-mono text-slate-700">{division.image}</span>
                </div>
                <div>
                  <span className="text-slate-500">CTA Label: </span>
                  <span className="font-semibold text-slate-800">{division.ctaLabel}</span>
                </div>
                <div>
                  <span className="text-slate-500">Display Order: </span>
                  <span className="font-mono font-bold text-orange-600">{division.displayOrder}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Division Quick Modal Editor */}
      {editingDivision && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setEditingDivision(null)}
          />

          <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-orange-50 rounded-xl text-orange-600 border border-orange-200">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-[#0F172A]">
                    Edit Division: {editingDivision.title}
                  </h3>
                  <div className="text-xs text-slate-400 font-mono">ID: {editingDivision.id}</div>
                </div>
              </div>

              <button
                onClick={() => setEditingDivision(null)}
                className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AdminFormField label="Division Title" required>
                  <AdminInput
                    value={editingDivision.title}
                    onChange={(e) =>
                      setEditingDivision({ ...editingDivision, title: e.target.value })
                    }
                  />
                </AdminFormField>

                <AdminFormField label="URL Slug" required>
                  <AdminInput
                    value={editingDivision.slug}
                    onChange={(e) =>
                      setEditingDivision({ ...editingDivision, slug: e.target.value })
                    }
                  />
                </AdminFormField>
              </div>

              <AdminFormField label="Short Description" required>
                <AdminTextarea
                  rows={2}
                  value={editingDivision.shortDescription}
                  onChange={(e) =>
                    setEditingDivision({
                      ...editingDivision,
                      shortDescription: e.target.value,
                    })
                  }
                />
              </AdminFormField>

              <AdminFormField label="Full Description" required>
                <AdminTextarea
                  rows={3}
                  value={editingDivision.fullDescription}
                  onChange={(e) =>
                    setEditingDivision({
                      ...editingDivision,
                      fullDescription: e.target.value,
                    })
                  }
                />
              </AdminFormField>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <AdminFormField label="Status">
                  <AdminSelect
                    value={editingDivision.status}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setEditingDivision({
                        ...editingDivision,
                        status: e.target.value as DivisionStatus,
                      })
                    }
                    options={[
                      { label: "Published", value: "published" },
                      { label: "Draft", value: "draft" },
                      { label: "Archived", value: "archived" },
                    ]}
                  />
                </AdminFormField>

                <AdminFormField label="Display Order">
                  <AdminInput
                    type="number"
                    value={editingDivision.displayOrder}
                    onChange={(e) =>
                      setEditingDivision({
                        ...editingDivision,
                        displayOrder: parseInt(e.target.value) || 1,
                      })
                    }
                  />
                </AdminFormField>

                <AdminFormField label="CTA Button Label">
                  <AdminInput
                    value={editingDivision.ctaLabel}
                    onChange={(e) =>
                      setEditingDivision({ ...editingDivision, ctaLabel: e.target.value })
                    }
                  />
                </AdminFormField>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setEditingDivision(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>

              <Button
                onClick={() => handleUpdateItem(editingDivision)}
                variant="primary"
                size="sm"
                className="rounded-xl font-semibold shadow-md"
              >
                Apply Changes
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Save Bar */}
      <AdminSaveBar
        isDirty={isDirty}
        isSaving={saving}
        saveSuccess={saveSuccess}
        saveError={saveError}
        onSave={handleSaveAll}
        onCancel={handleCancel}
      />
    </div>
  );
}
