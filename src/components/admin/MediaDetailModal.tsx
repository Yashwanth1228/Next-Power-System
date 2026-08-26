"use client";

import React, { useState, useEffect } from "react";
import { MediaAsset, MediaCategory, MediaReferenceCheck } from "@/lib/cms/cmsTypes";
import { AdminFormField } from "./AdminFormField";
import { AdminInput } from "./AdminInput";
import { AdminTextarea } from "./AdminTextarea";
import { AdminSelect } from "./AdminSelect";
import { Button } from "@/components/ui/Button";
import { X, Copy, Check, AlertTriangle, Archive, Trash2 } from "lucide-react";

interface MediaDetailModalProps {
  asset: MediaAsset | null;
  onClose: () => void;
  onUpdate: (asset: MediaAsset) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export const MediaDetailModal: React.FC<MediaDetailModalProps> = ({
  asset,
  onClose,
  onUpdate,
  onArchive,
  onDelete,
}) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState<MediaAsset | null>(asset);
  const [prevAssetId, setPrevAssetId] = useState<string | null>(asset?.id || null);
  const [refCheck, setRefCheck] = useState<MediaReferenceCheck | null>(null);
  const [loadingRefs, setLoadingRefs] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  if (asset && asset.id !== prevAssetId) {
    setPrevAssetId(asset.id);
    setFormData(asset);
    setDeleteError("");
  }

  useEffect(() => {
    let active = true;
    if (asset) {
      fetch("/api/admin/media", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "checkReferences", id: asset.id }),
      })
        .then((res) => (res.ok ? res.json() : null))
        .then((res) => {
          if (active && res?.success) setRefCheck(res.data);
        })
        .finally(() => {
          if (active) setLoadingRefs(false);
        });
    }
    return () => {
      active = false;
    };
  }, [asset]);

  if (!asset || !formData) return null;

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(asset.url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSaveMetadata = () => {
    onUpdate(formData);
  };

  const handleDeleteAttempt = () => {
    setDeleteError("");
    if (refCheck?.isReferenced) {
      setDeleteError(
        `Cannot delete: Referenced in ${refCheck.referenceCount || refCheck.count || 1} places. Please archive instead.`
      );
      return;
    }
    onDelete(asset.id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="space-y-0.5">
            <h3 className="text-lg font-extrabold text-[#0F172A]">{formData.title}</h3>
            <div className="text-xs font-mono text-slate-400">ID: {formData.id} | {formData.fileName}</div>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column: Image Preview */}
          <div className="md:col-span-5 space-y-3">
            <div className="relative aspect-4/3 w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
              <img src={formData.url} alt={formData.altText} className="w-full h-full object-cover" />
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs text-slate-600 font-mono">
              <div className="flex justify-between">
                <span>Category:</span>
                <span className="font-bold text-slate-800 uppercase">{formData.category}</span>
              </div>
              <div className="flex justify-between">
                <span>Format:</span>
                <span className="uppercase">{formData.format || "JPG"}</span>
              </div>
              <div className="flex justify-between">
                <span>Uploaded:</span>
                <span>{new Date(formData.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {/* URL Copy Button */}
            <button
              onClick={handleCopyUrl}
              className="w-full py-2 px-3 text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl flex items-center justify-center gap-1.5 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? "URL Copied to Clipboard!" : "Copy Image URL"}</span>
            </button>
          </div>

          {/* Right Column: Metadata Form */}
          <div className="md:col-span-7 space-y-4">
            <AdminFormField label="Asset Title" required>
              <AdminInput
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
            </AdminFormField>

            <AdminFormField label="Alt Text" required helperText="Mandatory for search engines & accessibility">
              <AdminInput
                value={formData.altText}
                onChange={(e) => setFormData({ ...formData, altText: e.target.value })}
              />
            </AdminFormField>

            <AdminFormField label="Description">
              <AdminTextarea
                rows={2}
                value={formData.description || ""}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </AdminFormField>

            <AdminFormField label="Category">
              <AdminSelect
                value={formData.category}
                onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                  setFormData({ ...formData, category: e.target.value as Exclude<MediaCategory, "all"> })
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

            {/* Reference Safety Audit Status */}
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
              <div className="text-xs font-bold text-slate-800 flex items-center justify-between">
                <span>Usage Reference Audit</span>
                {loadingRefs ? (
                  <span className="text-[10px] text-slate-400 font-mono">Checking...</span>
                ) : refCheck?.isReferenced ? (
                  <span className="text-[10px] font-mono text-amber-700 font-bold bg-amber-100 px-2 py-0.5 rounded-md">
                    Used in {refCheck.referenceCount} place(s)
                  </span>
                ) : (
                  <span className="text-[10px] font-mono text-emerald-700 font-bold bg-emerald-100 px-2 py-0.5 rounded-md">
                    Safe to delete
                  </span>
                )}
              </div>

              {refCheck?.isReferenced && (
                <div className="text-[11px] text-slate-600 space-y-0.5">
                  {(refCheck.references || refCheck.usageLocations || []).map((r: any, i: number) => (
                    <div key={i}>
                      • <span className="font-semibold">{r.type || r.component || "Component"}:</span> {r.title || r.field || "Reference"}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {deleteError && (
              <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-xl flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0 text-rose-600" />
                <span>{deleteError}</span>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Button
              onClick={() => onArchive(asset.id)}
              variant="outline"
              size="sm"
              className="rounded-xl font-semibold text-xs text-amber-700 border-amber-200 bg-amber-50 hover:bg-amber-100 w-full sm:w-auto"
            >
              <Archive className="w-3.5 h-3.5 mr-1.5" />
              Archive Asset
            </Button>

            <Button
              onClick={handleDeleteAttempt}
              variant="outline"
              size="sm"
              className="rounded-xl font-semibold text-xs text-rose-700 border-rose-200 bg-rose-50 hover:bg-rose-100 w-full sm:w-auto"
            >
              <Trash2 className="w-3.5 h-3.5 mr-1.5" />
              Delete Asset
            </Button>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
            >
              Cancel
            </button>

            <Button
              onClick={handleSaveMetadata}
              variant="primary"
              size="sm"
              className="rounded-xl font-semibold shadow-md"
            >
              Save Metadata
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
