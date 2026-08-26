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
import { TelecomUnitCMS, TelecomServiceCMS, DivisionStatus } from "@/lib/cms/cmsTypes";
import { Wrench, Edit2, Plus, X, Radio } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function AdminTelecomServicesPage() {
  const [units, setUnits] = useState<TelecomUnitCMS[]>([]);
  const [services, setServices] = useState<TelecomServiceCMS[]>([]);
  const [initialUnits, setInitialUnits] = useState<TelecomUnitCMS[]>([]);
  const [initialServices, setInitialServices] = useState<TelecomServiceCMS[]>([]);
  const [activeTab, setActiveTab] = useState<"services" | "units">("services");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const [editingUnit, setEditingUnit] = useState<TelecomUnitCMS | null>(null);
  const [editingService, setEditingService] = useState<TelecomServiceCMS | null>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch("/api/admin/cms/telecom");
        if (res.ok) {
          const result = await res.json();
          setUnits(result.data.units);
          setServices(result.data.services);
          setInitialUnits(JSON.parse(JSON.stringify(result.data.units)));
          setInitialServices(JSON.parse(JSON.stringify(result.data.services)));
        }
      } catch {
        setSaveError("Failed to load Telecom CMS data.");
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const isDirty =
    JSON.stringify(units) !== JSON.stringify(initialUnits) ||
    JSON.stringify(services) !== JSON.stringify(initialServices);

  const handleSave = async () => {
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/telecom", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ units, services }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setInitialUnits(JSON.parse(JSON.stringify(result.data.units)));
        setInitialServices(JSON.parse(JSON.stringify(result.data.services)));
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 3000);
      } else {
        setSaveError(result.message || "Save operation failed.");
      }
    } catch {
      setSaveError("Network error while saving Telecom data.");
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setUnits(JSON.parse(JSON.stringify(initialUnits)));
    setServices(JSON.parse(JSON.stringify(initialServices)));
    setSaveError("");
    setSaveSuccess(false);
  };

  const filteredServices = services.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.shortDescription || "").toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredUnits = units.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.shortDescription.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleAddService = () => {
    const newService: TelecomServiceCMS = {
      id: `telecom-service-${Date.now()}`,
      name: "New Telecom Service",
      category: "service_offering",
      shortDescription: "Enter short service summary...",
      detailedDescription: "Enter detailed technical service description...",
      imageRef: "/images/hero-telecom.jpg",
      iconName: "Wrench",
      displayOrder: services.length + 1,
      featured: false,
      status: "draft",
    };
    setServices([...services, newService]);
    setEditingService(newService);
  };

  if (loading) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Telecom Services CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      <AdminPageHeader
        title="Telecom Infrastructure Services Management"
        description="Manage PIU power units (PMU, PU, PSU, ACPDB, IPU) and specialized telecom field engineering service offerings."
        badgeText="PHASE 3 CMS"
        badgeVariant="orange"
        icon={Wrench}
      />

      {/* Controls Header */}
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-2xl w-full sm:w-auto">
          <button
            onClick={() => setActiveTab("services")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === "services"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Service Offerings ({services.length})
          </button>
          <button
            onClick={() => setActiveTab("units")}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition-all ${
              activeTab === "units"
                ? "bg-[#0F172A] text-white shadow-xs"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            PIU Power Units ({units.length})
          </button>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
          <AdminSearch
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search telecom services & units..."
            className="w-full sm:w-64"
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
            className="w-full sm:w-40"
          />

          {activeTab === "services" && (
            <Button onClick={handleAddService} variant="primary" size="sm" className="rounded-xl font-semibold w-full sm:w-auto shrink-0">
              <Plus className="w-3.5 h-3.5 mr-1.5" />
              Add Service
            </Button>
          )}
        </div>
      </div>

      {/* TAB 1: TELECOM SERVICES LIST */}
      {activeTab === "services" && (
        <div className="space-y-4">
          {filteredServices.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
              <Radio className="w-10 h-10 text-slate-300 mx-auto" />
              <div className="text-sm font-bold text-slate-700">No telecom services found</div>
              <p className="text-xs text-slate-400">Try clearing search filters or add a new service.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredServices.map((service, index) => (
                <div
                  key={service.id}
                  className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-3 hover:border-slate-300 transition-colors"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-slate-900 text-white font-mono font-bold text-xs flex items-center justify-center">
                        0{index + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-base font-extrabold text-[#0F172A]">{service.name}</h4>
                          <AdminStatusBadge status={service.status} />
                          {service.featured && (
                            <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-orange-100 text-orange-800 rounded-md">
                              Featured
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-mono text-slate-400 mt-0.5">ID: {service.id}</div>
                      </div>
                    </div>

                    <Button
                      onClick={() => setEditingService({ ...service })}
                      variant="outline"
                      size="sm"
                      className="rounded-xl font-semibold text-xs shrink-0"
                    >
                      <Edit2 className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                      Edit Service
                    </Button>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    {service.shortDescription}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PIU POWER UNITS LIST */}
      {activeTab === "units" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredUnits.map((unit) => (
              <div
                key={unit.id}
                className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-2xs space-y-3"
              >
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-1 rounded-xl bg-cyan-50 border border-cyan-200 text-cyan-800 font-mono font-extrabold text-xs">
                      {unit.code}
                    </span>
                    <h4 className="text-sm font-extrabold text-[#0F172A]">{unit.name}</h4>
                  </div>
                  <AdminStatusBadge status={unit.status} />
                </div>

                <p className="text-xs text-slate-600 leading-relaxed font-normal">{unit.shortDescription}</p>

                <div className="pt-2 flex justify-end">
                  <Button
                    onClick={() => setEditingUnit({ ...unit })}
                    variant="outline"
                    size="sm"
                    className="rounded-xl font-semibold text-xs"
                  >
                    <Edit2 className="w-3.5 h-3.5 mr-1.5 text-orange-600" />
                    Edit Unit Specs
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EDIT SERVICE MODAL */}
      {editingService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={() => setEditingService(null)} />

          <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-lg font-extrabold text-[#0F172A]">Edit Telecom Service</h3>
              <button onClick={() => setEditingService(null)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <AdminFormField label="Service Name" required>
                <AdminInput
                  value={editingService.name}
                  onChange={(e) => setEditingService({ ...editingService, name: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Short Description" required>
                <AdminTextarea
                  rows={2}
                  value={editingService.shortDescription}
                  onChange={(e) => setEditingService({ ...editingService, shortDescription: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Detailed Description">
                <AdminTextarea
                  rows={3}
                  value={editingService.detailedDescription}
                  onChange={(e) => setEditingService({ ...editingService, detailedDescription: e.target.value })}
                />
              </AdminFormField>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AdminFormField label="Status">
                  <AdminSelect
                    value={editingService.status}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                      setEditingService({ ...editingService, status: e.target.value as DivisionStatus })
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
                    value={editingService.displayOrder}
                    onChange={(e) => setEditingService({ ...editingService, displayOrder: parseInt(e.target.value) || 1 })}
                  />
                </AdminFormField>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setEditingService(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Cancel
              </button>
              <Button
                onClick={() => {
                  setServices(services.map((s) => (s.id === editingService.id ? editingService : s)));
                  setEditingService(null);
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

      {/* EDIT UNIT MODAL */}
      {editingUnit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={() => setEditingUnit(null)} />

          <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-lg w-full p-6 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-extrabold text-[#0F172A]">Edit PIU Unit: {editingUnit.code}</h3>
              <button onClick={() => setEditingUnit(null)} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <AdminFormField label="Unit Full Name" required>
                <AdminInput
                  value={editingUnit.name}
                  onChange={(e) => setEditingUnit({ ...editingUnit, name: e.target.value })}
                />
              </AdminFormField>

              <AdminFormField label="Short Description" required>
                <AdminTextarea
                  rows={3}
                  value={editingUnit.shortDescription}
                  onChange={(e) => setEditingUnit({ ...editingUnit, shortDescription: e.target.value })}
                />
              </AdminFormField>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end gap-3">
              <button onClick={() => setEditingUnit(null)} className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl">
                Cancel
              </button>
              <Button
                onClick={() => {
                  setUnits(units.map((u) => (u.id === editingUnit.id ? editingUnit : u)));
                  setEditingUnit(null);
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
