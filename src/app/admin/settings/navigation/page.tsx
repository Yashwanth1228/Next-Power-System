"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminToggle } from "@/components/admin/AdminToggle";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { NavigationItemCMS } from "@/lib/cms/cmsTypes";
import { Compass } from "lucide-react";

export default function AdminNavigationSettingsPage() {
  const [navigation, setNavigation] = useState<NavigationItemCMS[]>([]);
  const [initialNavigation, setInitialNavigation] = useState<NavigationItemCMS[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchNavigation() {
      try {
        const res = await fetch("/api/admin/cms/navigation");
        if (res.ok) {
          const result = await res.json();
          setNavigation(result.data);
          setInitialNavigation(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load navigation settings.");
      } finally {
        setLoading(false);
      }
    }
    fetchNavigation();
  }, []);

  const isDirty = JSON.stringify(navigation) !== JSON.stringify(initialNavigation);

  const handleSave = async () => {
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/navigation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(navigation),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setInitialNavigation(JSON.parse(JSON.stringify(result.data)));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(result.message || "Save operation failed.");
      }
    } catch {
      setSaveError("Network error while saving navigation.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setNavigation(JSON.parse(JSON.stringify(initialNavigation)));
    setSaveError("");
    setSaveSuccess(false);
  };

  if (loading) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Navigation CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Navigation Structure Management"
        description="Manage top navbar links, URLs, and child dropdown items for the public website."
        badgeText="PHASE 2 CMS"
        badgeVariant="orange"
        icon={Compass}
      />

      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
        <div className="space-y-1 pb-4 border-b border-slate-100">
          <h3 className="text-lg font-extrabold text-[#0F172A]">Public Main Navigation Links</h3>
          <p className="text-xs text-slate-500 font-normal">
            Configure order, labels, URLs, and child items.
          </p>
        </div>

        <div className="space-y-4">
          {navigation.map((nav, index) => (
            <div key={nav.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-mono text-xs font-bold flex items-center justify-center">
                    {index + 1}
                  </span>
                  <span className="text-sm font-bold text-[#0F172A]">{nav.title}</span>
                  {nav.children && (
                    <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-orange-100 text-orange-800 rounded-md">
                      Has Submenu ({nav.children.length})
                    </span>
                  )}
                </div>

                <AdminToggle
                  label="Active"
                  checked={nav.active}
                  onChange={(checked) => {
                    const updated = [...navigation];
                    updated[index] = { ...nav, active: checked };
                    setNavigation(updated);
                  }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <AdminFormField label="Link Title">
                  <AdminInput
                    value={nav.title}
                    onChange={(e) => {
                      const updated = [...navigation];
                      updated[index] = { ...nav, title: e.target.value };
                      setNavigation(updated);
                    }}
                  />
                </AdminFormField>

                <AdminFormField label="URL Path">
                  <AdminInput
                    value={nav.href}
                    onChange={(e) => {
                      const updated = [...navigation];
                      updated[index] = { ...nav, href: e.target.value };
                      setNavigation(updated);
                    }}
                  />
                </AdminFormField>
              </div>

              {/* Submenu Children Editor */}
              {nav.children && nav.children.length > 0 && (
                <div className="pt-3 border-t border-slate-200 space-y-3 pl-4 border-l-2 border-orange-500/40 my-2">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500">
                    Solutions Dropdown Items
                  </div>

                  <div className="space-y-3">
                    {nav.children.map((child, cIdx) => (
                      <div key={child.id} className="p-3 bg-white border border-slate-200 rounded-xl grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <AdminFormField label="Child Title">
                          <AdminInput
                            value={child.title}
                            onChange={(e) => {
                              const updatedNav = [...navigation];
                              const updatedChildren = [...(nav.children || [])];
                              updatedChildren[cIdx] = { ...child, title: e.target.value };
                              updatedNav[index] = { ...nav, children: updatedChildren };
                              setNavigation(updatedNav);
                            }}
                          />
                        </AdminFormField>

                        <AdminFormField label="Child Path">
                          <AdminInput
                            value={child.href}
                            onChange={(e) => {
                              const updatedNav = [...navigation];
                              const updatedChildren = [...(nav.children || [])];
                              updatedChildren[cIdx] = { ...child, href: e.target.value };
                              updatedNav[index] = { ...nav, children: updatedChildren };
                              setNavigation(updatedNav);
                            }}
                          />
                        </AdminFormField>
                      </div>
                    ))}
                  </div>
                </div>
              )}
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
