"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminSelect } from "@/components/admin/AdminSelect";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { GarmentProductCMS, GarmentCategoryCMS, DivisionStatus } from "@/lib/cms/cmsTypes";
import { Scissors, Plus, Edit2, X, Shirt } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminGarmentsPage() {
  const [products, setProducts] = useState<GarmentProductCMS[]>([]);
  const [categories, setCategories] = useState<GarmentCategoryCMS[]>([]);
  const [initialProducts, setInitialProducts] = useState<GarmentProductCMS[]>([]);
  const [initialCategories, setInitialCategories] = useState<GarmentCategoryCMS[]>([]);

  const [activeTab, setActiveTab] = useState<"products" | "categories">("products");
  const [editingProduct, setEditingProduct] = useState<GarmentProductCMS | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/admin/cms/garments");
        if (res.ok) {
          const result = await res.json();
          setProducts(result.data.products);
          setCategories(result.data.categories);
          setInitialProducts(JSON.parse(JSON.stringify(result.data.products)));
          setInitialCategories(JSON.parse(JSON.stringify(result.data.categories)));
        }
      } catch {
        setSaveError("Failed to load Garments CMS data.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const isDirty =
    JSON.stringify(products) !== JSON.stringify(initialProducts) ||
    JSON.stringify(categories) !== JSON.stringify(initialCategories);

  const handleSave = async () => {
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/garments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ products, categories }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setInitialProducts(JSON.parse(JSON.stringify(result.data.products)));
        setInitialCategories(JSON.parse(JSON.stringify(result.data.categories)));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(result.message || "Save operation failed.");
      }
    } catch {
      setSaveError("Network error while saving Garments content.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setProducts(JSON.parse(JSON.stringify(initialProducts)));
    setCategories(JSON.parse(JSON.stringify(initialCategories)));
    setSaveError("");
    setSaveSuccess(false);
  };

  const handleAddProduct = () => {
    const newProd: GarmentProductCMS = {
      id: `garment-${Date.now()}`,
      name: "New Tailored Garment Item",
      category: "Tailored Apparel",
      description: "Custom tailored apparel item prepared to client order preferences.",
      images: ["/images/hero-garments.jpg"],
      availableSizes: ["Custom Fitment"],
      availableColors: ["Custom Selection"],
      fabric: "Client Choice",
      featured: true,
      displayOrder: products.length + 1,
      status: "draft",
    };
    setProducts([...products, newProd]);
    setEditingProduct(newProd);
  };

  if (loading) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Garments CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Tailored Garments & Apparel Management"
        description="Manage tailored clothing collection items, custom fitting specifications, and product catalog entries."
        badgeText="PHASE 3 CMS"
        badgeVariant="orange"
        icon={Scissors}
      />

      {/* Controls */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("products")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === "products"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Garment Items ({products.length})
          </button>
          <button
            onClick={() => setActiveTab("categories")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === "categories"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Garment Categories ({categories.length})
          </button>
        </div>

        {activeTab === "products" && (
          <Button onClick={handleAddProduct} variant="primary" size="sm" className="rounded-xl font-semibold w-full sm:w-auto">
            <Plus className="w-3.5 h-3.5 mr-1.5" />
            Add Garment Entry
          </Button>
        )}
      </div>

      {/* TAB 1: GARMENT PRODUCTS */}
      {activeTab === "products" && (
        <div className="space-y-4">
          {products.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
              <Shirt className="w-10 h-10 text-slate-300 mx-auto" />
              <div className="text-sm font-bold text-slate-700">No garment entries added yet</div>
              <p className="text-xs text-slate-400">Click &apos;Add Garment Entry&apos; to create a new entry.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((item, index) => (
                <div key={item.id} className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs space-y-3">
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-2.5">
                      <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center">
                        0{index + 1}
                      </span>
                      <h4 className="text-sm font-extrabold text-[#0F172A]">{item.name}</h4>
                    </div>
                    <AdminStatusBadge status={item.status} />
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">{item.description}</p>

                  <div className="p-3 bg-slate-50 rounded-xl text-[11px] space-y-1 font-mono text-slate-600">
                    <div>Category: {item.category}</div>
                    <div>Fabric: {item.fabric}</div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <Button
                      onClick={() => setEditingProduct({ ...item })}
                      variant="outline"
                      size="sm"
                      className="rounded-xl font-semibold text-xs"
                    >
                      <Edit2 className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                      Edit Entry
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: CATEGORIES */}
      {activeTab === "categories" && (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <Shirt className="w-10 h-10 text-slate-300 mx-auto" />
          <div className="text-sm font-bold text-slate-700">No garment categories added yet</div>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Specific garment categories (Men&apos;s, Women&apos;s, Uniforms, Custom Suits) will be populated upon official client catalog confirmation.
          </p>
        </div>
      )}

      {/* EDIT PRODUCT MODAL */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={() => setEditingProduct(null)} />

          <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-xl w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-[#0F172A]">Edit Garment Product</h3>
              <button onClick={() => setEditingProduct(null)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <AdminFormField label="Product Title" required>
                <AdminInput
                  value={editingProduct.name}
                  onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Category">
                <AdminInput
                  value={editingProduct.category}
                  onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Description" required>
                <AdminTextarea
                  rows={3}
                  value={editingProduct.description}
                  onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Fabric / Material Specifications">
                <AdminInput
                  value={editingProduct.fabric}
                  onChange={(e) => setEditingProduct({ ...editingProduct, fabric: e.target.value })}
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
                  setProducts(products.map((p) => (p.id === editingProduct.id ? editingProduct : p)));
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
