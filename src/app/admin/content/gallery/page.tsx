"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminSelect } from "@/components/admin/AdminSelect";
import { AdminStatusBadge } from "@/components/admin/AdminStatusBadge";
import { AdminSearch } from "@/components/admin/AdminSearch";
import { AdminFilter } from "@/components/admin/AdminFilter";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { MediaSelector } from "@/components/admin/MediaSelector";
import { GalleryItemCMS, DivisionStatus, MediaAsset, MediaCategory } from "@/lib/cms/cmsTypes";
import { Image as ImageIcon, Plus, Edit2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

type GalleryCategoryType = "telecom" | "ev" | "ups" | "garments" | "corporate";

export default function AdminGalleryCMSPage() {
  const [items, setItems] = useState<GalleryItemCMS[]>([]);
  const [initialItems, setInitialItems] = useState<GalleryItemCMS[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const [editingItem, setEditingItem] = useState<GalleryItemCMS | null>(null);
  const [mediaSelectorOpen, setMediaSelectorOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/admin/cms/gallery");
        if (res.ok) {
          const result = await res.json();
          setItems(result.data);
          setInitialItems(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load Gallery CMS data.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const isDirty = JSON.stringify(items) !== JSON.stringify(initialItems);

  const handleSave = async () => {
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(items),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setInitialItems(JSON.parse(JSON.stringify(result.data)));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(result.message || "Save operation failed.");
      }
    } catch {
      setSaveError("Network error while saving Gallery items.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setItems(JSON.parse(JSON.stringify(initialItems)));
    setSaveError("");
    setSaveSuccess(false);
  };

  const filteredItems = items.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleAddGalleryItem = () => {
    const newItem: GalleryItemCMS = {
      id: `gal-item-${Date.now()}`,
      mediaUrl: "/images/hero-telecom.jpg",
      title: "New Gallery Visual Showcase",
      description: "Enter visual description of the field engineering work or product showcase...",
      category: "telecom",
      categoryLabel: "Telecom Services",
      altText: "New Visual Showcase",
      displayOrder: items.length + 1,
      featured: false,
      status: "draft",
    };
    setItems([...items, newItem]);
    setEditingItem(newItem);
  };

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case "telecom":
        return "Telecom Services";
      case "ev":
        return "EV Conversion";
      case "ups":
        return "UPS Solutions";
      case "garments":
        return "Tailored Garments";
      case "corporate":
        return "Corporate Leadership";
      default:
        return "Gallery Visual";
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Gallery CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Public Media Gallery Management"
        description="Manage visual media items displayed on the public /gallery page. Select images from the Media Library, manage categories, display ordering, and publishing status."
        badgeText="PHASE 4 CMS"
        badgeVariant="orange"
        icon={ImageIcon}
      />

      {/* Controls Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200 shadow-2xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
          <AdminSearch
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search gallery title or description..."
            className="w-full sm:w-80"
          />

          <AdminFilter
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { label: "All Categories", value: "all" },
              { label: "Telecom Services", value: "telecom" },
              { label: "EV Conversion", value: "ev" },
              { label: "UPS Solutions", value: "ups" },
              { label: "Tailored Garments", value: "garments" },
              { label: "Corporate Leadership", value: "corporate" },
            ]}
            className="w-full sm:w-44"
          />

          <AdminFilter
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              { label: "All Statuses", value: "all" },
              { label: "Published", value: "published" },
              { label: "Draft", value: "draft" },
              { label: "Archived", value: "archived" },
            ]}
            className="w-full sm:w-36"
          />
        </div>

        <Button
          onClick={handleAddGalleryItem}
          variant="primary"
          size="sm"
          className="rounded-xl font-semibold w-full md:w-auto shrink-0 shadow-md"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Gallery Item
        </Button>
      </div>

      {/* Items List Grid */}
      {filteredItems.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
          <ImageIcon className="w-12 h-12 text-slate-300 mx-auto" />
          <div className="text-sm font-bold text-slate-700">No gallery items found</div>
          <p className="text-xs text-slate-400">Try adjusting your filters or click &apos;Add Gallery Item&apos;.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl p-5 border border-slate-200 shadow-2xs space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-lg bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center">
                      #{item.displayOrder}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold uppercase rounded-md bg-slate-100 text-slate-700">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <AdminStatusBadge status={item.status} />
                </div>

                <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                  <img src={item.mediaUrl} alt={item.altText} className="w-full h-full object-cover" />
                </div>

                <div className="space-y-1">
                  <h4 className="text-sm font-extrabold text-[#0F172A] leading-snug">{item.title}</h4>
                  <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{item.description}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[11px] font-mono text-slate-400">ID: {item.id}</span>
                <Button
                  onClick={() => setEditingItem({ ...item })}
                  variant="outline"
                  size="sm"
                  className="rounded-xl font-semibold text-xs"
                >
                  <Edit2 className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                  Edit Item
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* EDIT GALLERY ITEM MODAL */}
      {editingItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={() => setEditingItem(null)} />

          <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-[#0F172A]">Edit Gallery Item</h3>
              <button onClick={() => setEditingItem(null)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              {/* Media Reference Picker */}
              <AdminFormField label="Gallery Visual Image Asset" required>
                <div className="flex items-center gap-4 p-3 bg-slate-50 border border-slate-200 rounded-2xl">
                  <div className="w-16 h-12 rounded-xl overflow-hidden bg-slate-200 shrink-0">
                    <img src={editingItem.mediaUrl} alt={editingItem.altText} className="w-full h-full object-cover" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-mono text-slate-500 truncate">{editingItem.mediaUrl}</div>
                    <div className="text-[11px] text-slate-400">Selected from Media Library</div>
                  </div>

                  <Button
                    onClick={() => setMediaSelectorOpen(true)}
                    variant="outline"
                    size="sm"
                    className="rounded-xl font-semibold text-xs shrink-0"
                  >
                    Change Image
                  </Button>
                </div>
              </AdminFormField>

              <AdminFormField label="Gallery Item Title" required>
                <AdminInput
                  value={editingItem.title}
                  onChange={(e) => setEditingItem({ ...editingItem, title: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Description" required>
                <AdminTextarea
                  rows={3}
                  value={editingItem.description}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                />
              </AdminFormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AdminFormField label="Category">
                  <AdminSelect
                    value={editingItem.category}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => {
                      const cat = e.target.value as GalleryCategoryType;
                      setEditingItem({
                        ...editingItem,
                        category: cat,
                        categoryLabel: getCategoryLabel(cat),
                      });
                    }}
                    options={[
                      { label: "Telecom Services", value: "telecom" },
                      { label: "EV Conversion", value: "ev" },
                      { label: "UPS Solutions", value: "ups" },
                      { label: "Tailored Garments", value: "garments" },
                      { label: "Corporate Leadership", value: "corporate" },
                    ]}
                  />
                </AdminFormField>

                <AdminFormField label="Display Order">
                  <AdminInput
                    type="number"
                    value={editingItem.displayOrder}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, displayOrder: parseInt(e.target.value) || 1 })
                    }
                  />
                </AdminFormField>
              </div>

              <AdminFormField label="Status">
                <AdminSelect
                  value={editingItem.status}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                    setEditingItem({ ...editingItem, status: e.target.value as DivisionStatus })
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
              <button
                onClick={() => setEditingItem(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <Button
                onClick={() => {
                  setItems(items.map((i) => (i.id === editingItem.id ? editingItem : i)));
                  setEditingItem(null);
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

      {/* MEDIA SELECTOR MODAL FOR GALLERY */}
      <MediaSelector
        isOpen={mediaSelectorOpen}
        onClose={() => setMediaSelectorOpen(false)}
        onSelect={(selectedAsset: MediaAsset) => {
          if (editingItem) {
            setEditingItem({
              ...editingItem,
              mediaId: selectedAsset.id,
              mediaUrl: selectedAsset.url,
              altText: selectedAsset.altText || editingItem.altText,
            });
          }
        }}
        selectedMediaId={editingItem?.mediaId || editingItem?.mediaUrl}
        defaultCategory={editingItem?.category as MediaCategory}
      />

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
