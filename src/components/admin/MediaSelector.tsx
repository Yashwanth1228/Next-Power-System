"use client";

import React, { useState, useEffect } from "react";
import { MediaAsset, MediaCategory } from "@/lib/cms/cmsTypes";
import { AdminSearch } from "./AdminSearch";
import { AdminFilter } from "./AdminFilter";
import { AdminFormField } from "./AdminFormField";
import { AdminInput } from "./AdminInput";
import { AdminSelect } from "./AdminSelect";
import { Button } from "@/components/ui/Button";
import { X, Upload, Check, ImageIcon, Image as ImageIcon2 } from "lucide-react";

interface MediaSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (media: MediaAsset) => void;
  selectedMediaId?: string;
  defaultCategory?: MediaCategory;
}

export const MediaSelector: React.FC<MediaSelectorProps> = ({
  isOpen,
  onClose,
  onSelect,
  selectedMediaId,
  defaultCategory = "all",
}) => {
  const [activeTab, setActiveTab] = useState<"library" | "upload">("library");
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>(defaultCategory);
  const [selectedAsset, setSelectedAsset] = useState<MediaAsset | null>(null);

  // Upload Form State
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadPreview, setUploadPreview] = useState<string>("");
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadAltText, setUploadAltText] = useState("");
  const [uploadCategory, setUploadCategory] = useState<MediaCategory>(
    defaultCategory === "all" ? "other" : defaultCategory
  );
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (isOpen) {
      fetch("/api/admin/media")
        .then((res) => (res.ok ? res.json() : null))
        .then((result) => {
          if (active && result?.data) {
            setAssets(result.data);
            if (selectedMediaId) {
              const match = result.data.find(
                (m: MediaAsset) => m.id === selectedMediaId || m.url === selectedMediaId
              );
              if (match) setSelectedAsset(match);
            }
          }
        })
        .finally(() => {
          if (active) setLoading(false);
        });
    }
    return () => {
      active = false;
    };
  }, [isOpen, selectedMediaId]);

  if (!isOpen) return null;

  const filteredAssets = assets.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.fileName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.altText.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = categoryFilter === "all" || item.category === categoryFilter;

    return matchesSearch && matchesCategory && item.status === "published";
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadFile(file);
      setUploadTitle(file.name.replace(/\.[^/.]+$/, ""));
      setUploadAltText(file.name.replace(/\.[^/.]+$/, ""));
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) {
      setUploadError("Please select an image file to upload.");
      return;
    }

    setUploading(true);
    setUploadError("");

    try {
      const formData = new FormData();
      formData.append("file", uploadFile);
      formData.append("title", uploadTitle);
      formData.append("altText", uploadAltText);
      formData.append("category", uploadCategory);

      const res = await fetch("/api/admin/media/upload", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();

      if (res.ok && result.success) {
        onSelect(result.data);
        onClose();
      } else {
        setUploadError(result.message || "Upload failed.");
      }
    } catch {
      setUploadError("Network error during upload.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-4xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto flex flex-col justify-between animate-in zoom-in-95 duration-150">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <ImageIcon2 className="w-5 h-5 text-orange-600" />
              <h3 className="text-lg font-extrabold text-[#0F172A]">Select Media Asset</h3>
            </div>

            <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center gap-2 pt-4">
            <button
              onClick={() => setActiveTab("library")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === "library" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Media Library ({assets.length})
            </button>
            <button
              onClick={() => setActiveTab("upload")}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
                activeTab === "upload" ? "bg-[#0F172A] text-white shadow-xs" : "text-slate-600 hover:bg-slate-100"
              }`}
            >
              Upload New Image
            </button>
          </div>

          {/* TAB 1: MEDIA LIBRARY */}
          {activeTab === "library" && (
            <div className="space-y-4 pt-4">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
                <AdminSearch
                  value={searchQuery}
                  onChange={setSearchQuery}
                  placeholder="Search media by title or filename..."
                  className="w-full sm:w-72"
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
              </div>

              {loading ? (
                <div className="p-8 text-center space-y-2">
                  <div className="w-6 h-6 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
                  <div className="text-xs text-slate-500 font-mono">Loading Media Library...</div>
                </div>
              ) : filteredAssets.length === 0 ? (
                <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <ImageIcon className="w-8 h-8 text-slate-300 mx-auto" />
                  <div className="text-xs font-bold text-slate-700">No matching media found</div>
                  <p className="text-[11px] text-slate-400">Try adjusting your search query or upload a new image.</p>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[380px] overflow-y-auto p-1">
                  {filteredAssets.map((asset) => {
                    const isSelected = selectedAsset?.id === asset.id;
                    return (
                      <div
                        key={asset.id}
                        onClick={() => setSelectedAsset(asset)}
                        className={`relative aspect-4/3 rounded-2xl overflow-hidden border-2 cursor-pointer transition-all ${
                          isSelected
                            ? "border-orange-500 ring-2 ring-orange-500/30 scale-[1.02]"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        <img src={asset.url} alt={asset.altText} className="w-full h-full object-cover" />

                        {isSelected && (
                          <div className="absolute top-2 right-2 p-1 bg-orange-500 text-white rounded-full">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        )}

                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 to-transparent p-2 text-white">
                          <div className="text-[11px] font-bold truncate">{asset.title}</div>
                          <div className="text-[9px] font-mono text-slate-300 uppercase">{asset.category}</div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: UPLOAD NEW IMAGE */}
          {activeTab === "upload" && (
            <form onSubmit={handleUploadSubmit} className="space-y-4 pt-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-5 space-y-3">
                  <div className="border-2 border-dashed border-slate-200 hover:border-orange-500 rounded-2xl p-4 text-center cursor-pointer transition-colors bg-slate-50 relative aspect-4/3 flex flex-col items-center justify-center">
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp,image/gif"
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
                    />

                    {uploadPreview ? (
                      <img src={uploadPreview} alt="Upload preview" className="w-full h-full object-cover rounded-xl" />
                    ) : (
                      <div className="space-y-2">
                        <Upload className="w-8 h-8 text-slate-400 mx-auto" />
                        <div className="text-xs font-bold text-[#0F172A]">Click or drag image file here</div>
                        <div className="text-[10px] text-slate-400">JPG, PNG, WEBP up to 10MB</div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-4">
                  <AdminFormField label="Image Title" required>
                    <AdminInput value={uploadTitle} onChange={(e) => setUploadTitle(e.target.value)} />
                  </AdminFormField>

                  <AdminFormField label="Alt Text" required helperText="Descriptive alt text for SEO">
                    <AdminInput value={uploadAltText} onChange={(e) => setUploadAltText(e.target.value)} />
                  </AdminFormField>

                  <AdminFormField label="Category">
                    <AdminSelect
                      value={uploadCategory}
                      onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                        setUploadCategory(e.target.value as MediaCategory)
                      }
                      options={[
                        { label: "Corporate", value: "corporate" },
                        { label: "Telecom", value: "telecom" },
                        { label: "EV Conversion", value: "ev" },
                        { label: "UPS Solutions", value: "ups" },
                        { label: "Garments", value: "garments" },
                        { label: "Homepage", value: "homepage" },
                        { label: "About Page", value: "about" },
                        { label: "Other", value: "other" },
                      ]}
                    />
                  </AdminFormField>

                  {uploadError && (
                    <div className="p-3 bg-rose-50 text-rose-700 text-xs rounded-xl font-semibold">{uploadError}</div>
                  )}
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
          <button onClick={onClose} className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl">
            Cancel
          </button>

          {activeTab === "library" ? (
            <Button
              onClick={() => {
                if (selectedAsset) {
                  onSelect(selectedAsset);
                  onClose();
                }
              }}
              disabled={!selectedAsset}
              variant="primary"
              size="sm"
              className="rounded-xl font-semibold"
            >
              Use Selected Image
            </Button>
          ) : (
            <Button
              onClick={handleUploadSubmit}
              disabled={uploading || !uploadFile}
              variant="primary"
              size="sm"
              className="rounded-xl font-semibold"
            >
              {uploading ? "Uploading Image..." : "Upload & Select"}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};
