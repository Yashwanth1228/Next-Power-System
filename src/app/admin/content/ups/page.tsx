"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminSelect } from "@/components/admin/AdminSelect";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { UPSContentData, UPSProductCMS, DivisionStatus } from "@/lib/cms/cmsTypes";
import { BatteryCharging, Plus, Edit2, X, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminUPSSolutionsPage() {
  const [formData, setFormData] = useState<UPSContentData | null>(null);
  const [initialData, setInitialData] = useState<UPSContentData | null>(null);
  const [editingProduct, setEditingProduct] = useState<UPSProductCMS | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/admin/cms/ups");
        if (res.ok) {
          const result = await res.json();
          setFormData(result.data);
          setInitialData(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load UPS Solutions CMS data.");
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
      const res = await fetch("/api/admin/cms/ups", {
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
      setSaveError("Network error while saving UPS content.");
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

  const handleAddProduct = () => {
    if (!formData) return;
    const newProd: UPSProductCMS = {
      id: `ups-product-${Date.now()}`,
      name: "New UPS Manufactured Product",
      modelName: "NPS-UPS-NEW",
      categoryPlaceholder: "Manufactured System",
      shortDescription: "Enter short product overview...",
      detailedDescription: "Enter detailed technical description...",
      imageRef: "/images/hero-ups.jpg",
      specNotice: "Capacity & datasheet pending client confirmation.",
      displayOrder: formData.products.length + 1,
      featured: true,
      status: "draft",
    };
    setFormData({ ...formData, products: [...formData.products, newProd] });
    setEditingProduct(newProd);
  };

  if (loading || !formData) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading UPS Solutions CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="UPS Manufacturing & Solutions Management"
        description="Manage overview statements, manufactured product categories, and power application areas for the UPS division."
        badgeText="PHASE 3 CMS"
        badgeVariant="orange"
        icon={BatteryCharging}
      />

      {/* SECTION 1: OVERVIEW */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="space-y-1 pb-4 border-b border-slate-100">
          <h3 className="text-lg font-extrabold text-[#0F172A]">UPS Division Overview</h3>
          <p className="text-xs text-slate-500 font-normal">
            Main title, summary, and call-to-action text for UPS manufacturing & sales.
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

      {/* SECTION 2: PRODUCTS CRUD */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <h3 className="text-lg font-extrabold text-[#0F172A]">UPS Manufactured & Supplied Products</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage product entries, model names, and status.
            </p>
          </div>

          <Button onClick={handleAddProduct} variant="primary" size="sm" className="rounded-xl font-semibold shrink-0">
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Add UPS Product
          </Button>
        </div>

        {formData.products.length === 0 ? (
          <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <div className="text-xs font-bold text-slate-600">No UPS products added yet.</div>
            <p className="text-[11px] text-slate-400">Click &apos;Add UPS Product&apos; to create a product entry.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {(formData.products || []).map((product: any, idx: number) => (
              <div key={product.id} className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center">
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-extrabold text-[#0F172A]">{product.name}</h4>
                        <AdminStatusBadge status={product.status} />
                      </div>
                      <div className="text-xs font-mono text-slate-400 mt-0.5">Model: {product.modelName}</div>
                    </div>
                  </div>

                  <Button
                    onClick={() => setEditingProduct({ ...product })}
                    variant="outline"
                    size="sm"
                    className="rounded-xl font-semibold text-xs shrink-0"
                  >
                    <Edit2 className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                    Edit Product
                  </Button>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">{product.shortDescription}</p>
                <div className="text-[11px] font-mono text-amber-700 bg-amber-50 p-2 rounded-lg border border-amber-200 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  <span>{product.specNotice}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={() => setEditingProduct(null)} />

          <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-[#0F172A]">Edit UPS Product</h3>
              <button onClick={() => setEditingProduct(null)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <AdminFormField label="Product Name" required>
                <AdminInput
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Model Code">
                <AdminInput
                  value={editingProduct.modelName}
                  onChange={(e) => setEditingProduct({ ...editingProduct, modelName: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Short Description" required>
                <AdminTextarea
                  rows={2}
                  value={editingProduct.shortDescription}
                  onChange={(e) => setEditingProduct({ ...editingProduct, shortDescription: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Status">
                <AdminSelect
                  value={editingProduct.status}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setEditingProduct({ ...editingProduct, status: e.target.value as DivisionStatus })
                  }
                  options={[
                    { label: "Published", value: "published" },
                    { label: "Draft", value: "draft" },
                    { label: "Archived", value: "archived" },
                  ]}
                />
              </AdminFormField>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setEditingProduct(null)} className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl">
                Cancel
              </button>
              <Button
                onClick={() => {
                  const updatedList = (formData.products || []).map((p: any) => (p.id === editingProduct.id ? editingProduct : p));
                  setFormData({ ...formData, products: updatedList });
                  setEditingProduct(null);
                }}
                variant="primary"
                size="sm"
                className="rounded-xl font-semibold"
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
        onSave={handleSave}
        onCancel={handleCancel}
      />
    </div>
  );
}
