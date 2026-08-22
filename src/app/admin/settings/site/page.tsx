"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { SiteSettingsCMS } from "@/lib/cms/cmsTypes";
import { Globe, AlertCircle, Building2, Phone, Share2, MapPin } from "lucide-react";

export default function AdminSiteSettingsPage() {
  const [formData, setFormData] = useState<SiteSettingsCMS | null>(null);
  const [initialData, setInitialData] = useState<SiteSettingsCMS | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchSettings() {
      try {
        const res = await fetch("/api/admin/cms/site");
        if (res.ok) {
          const result = await res.json();
          setFormData(result.data);
          setInitialData(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load site settings.");
      } finally {
        setLoading(false);
      }
    }
    fetchSettings();
  }, []);

  const isDirty = JSON.stringify(formData) !== JSON.stringify(initialData);

  const handleSave = async () => {
    if (!formData) return;

    // Validate Google Maps URLs if provided
    const mapsUrl = formData.contact.googleMapsUrl?.trim();
    if (mapsUrl && !mapsUrl.startsWith("https://")) {
      setSaveError("Please enter a valid Google Maps URL starting with https://");
      return;
    }

    const embedUrl = formData.contact.googleMapsEmbedUrl?.trim();
    if (embedUrl && !embedUrl.startsWith("https://")) {
      setSaveError("Please enter a valid Google Maps Embed URL starting with https://");
      return;
    }

    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/site", {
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
      setSaveError("Network error while saving site settings.");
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
        <div className="text-xs text-slate-500 font-mono">Loading Site Settings CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Site Information & Contact Settings"
        description="Manage corporate entity information, owner identity, contact placeholders, Google Maps location, and social media references."
        badgeText="PHASE 2 CMS"
        badgeVariant="orange"
        icon={Globe}
      />

      {/* SECTION 1: COMPANY BRANDING */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Building2 className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-extrabold text-[#0F172A]">Company Identity</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminFormField label="Company Name" required>
            <AdminInput
              value={formData.company.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  company: { ...formData.company, name: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Tagline / Mission Summary">
            <AdminInput
              value={formData.company.tagline}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  company: { ...formData.company, tagline: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Owner / Proprietor Name" required helperText="Confirmed Client Owner">
            <AdminInput
              value={formData.company.ownerName}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  company: { ...formData.company, ownerName: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Owner Title">
            <AdminInput
              value={formData.company.ownerTitle}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  company: { ...formData.company, ownerTitle: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Logo Image Reference">
            <AdminInput
              value={formData.company.logoRef}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  company: { ...formData.company, logoRef: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Favicon Reference">
            <AdminInput
              value={formData.company.faviconRef}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  company: { ...formData.company, faviconRef: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>
      </div>

      {/* SECTION 2: CONTACT INFORMATION */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Phone className="w-5 h-5 text-orange-600" />
            <h3 className="text-lg font-extrabold text-[#0F172A]">Contact & Office Details</h3>
          </div>

          <div className="px-2.5 py-1 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-mono font-bold uppercase flex items-center gap-1">
            <AlertCircle className="w-3 h-3 text-amber-600" />
            <span>Unconfirmed Client Data Placeholders</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminFormField label="Official Operations Email" helperText="To be confirmed by Next Power System">
            <AdminInput
              value={formData.contact.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, email: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Official Phone Line" helperText="To be confirmed by Next Power System">
            <AdminInput
              value={formData.contact.phone}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, phone: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Registered Corporate Address" className="sm:col-span-2">
            <AdminInput
              value={formData.contact.address}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, address: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Working Hours / Support Schedule" className="sm:col-span-2">
            <AdminInput
              value={formData.contact.workingHours}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, workingHours: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>
      </div>

      {/* SECTION 3: GOOGLE MAPS LOCATION MANAGEMENT */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <MapPin className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-extrabold text-[#0F172A]">Google Maps Location</h3>
        </div>

        <div className="grid grid-cols-1 gap-4">
          <AdminFormField
            label="Google Maps Location"
            helperText="Paste the Google Maps share link for the company's location (opens when clicking Get Directions)."
          >
            <AdminInput
              value={formData.contact.googleMapsUrl || ""}
              placeholder="Paste Google Maps location link (e.g. https://maps.google.com/...)"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, googleMapsUrl: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField
            label="Google Maps Embed URL (Optional)"
            helperText="Paste the Google Maps iframe embed src URL if available for interactive map display."
          >
            <AdminInput
              value={formData.contact.googleMapsEmbedUrl || ""}
              placeholder="https://www.google.com/maps/embed?pb=..."
              onChange={(e) =>
                setFormData({
                  ...formData,
                  contact: { ...formData.contact, googleMapsEmbedUrl: e.target.value },
                })
              }
            />
          </AdminFormField>
        </div>
      </div>

      {/* SECTION 4: SOCIAL MEDIA */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
          <Share2 className="w-5 h-5 text-orange-600" />
          <h3 className="text-lg font-extrabold text-[#0F172A]">Social Media Profiles</h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AdminFormField label="LinkedIn URL">
            <AdminInput
              value={formData.social.linkedin}
              placeholder="https://linkedin.com/company/next-power-system"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social: { ...formData.social, linkedin: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Facebook URL">
            <AdminInput
              value={formData.social.facebook}
              placeholder="https://facebook.com/nextpowersystem"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social: { ...formData.social, facebook: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="Instagram URL">
            <AdminInput
              value={formData.social.instagram}
              placeholder="https://instagram.com/nextpowersystem"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social: { ...formData.social, instagram: e.target.value },
                })
              }
            />
          </AdminFormField>

          <AdminFormField label="YouTube Channel URL">
            <AdminInput
              value={formData.social.youtube}
              placeholder="https://youtube.com/@nextpowersystem"
              onChange={(e) =>
                setFormData({
                  ...formData,
                  social: { ...formData.social, youtube: e.target.value },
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
