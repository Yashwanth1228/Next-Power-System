"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminToggle } from "@/components/admin/AdminToggle";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { HomepageContentData } from "@/lib/cms/cmsTypes";
import { FileText } from "lucide-react";

export default function AdminHomepageContentPage() {
  const [formData, setFormData] = useState<HomepageContentData | null>(null);
  const [initialData, setInitialData] = useState<HomepageContentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [activeTab, setActiveTab] = useState<"hero" | "slides" | "about" | "pillars" | "featured" | "cta">("hero");

  useEffect(() => {
    async function fetchContent() {
      try {
        const res = await fetch("/api/admin/cms/homepage");
        if (res.ok) {
          const result = await res.json();
          setFormData(result.data);
          setInitialData(JSON.parse(JSON.stringify(result.data)));
        }
      } catch {
        setSaveError("Failed to load homepage CMS data.");
      } finally {
        setLoading(false);
      }
    }
    fetchContent();
  }, []);

  const isDirty = JSON.stringify(formData) !== JSON.stringify(initialData);

  const handleSave = async () => {
    if (!formData) return;
    setSaving(true);
    setSaveError("");
    setSaveSuccess(false);

    try {
      const res = await fetch("/api/admin/cms/homepage", {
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
      setSaveError("Network error while saving homepage content.");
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
        <div className="text-xs text-slate-500 font-mono">Loading Homepage CMS Editor...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-20">
      <AdminPageHeader
        title="Homepage Content Management"
        description="Edit structured text, hero carousel slides, about preview, operational pillars, and CTA sections for the main homepage."
        badgeText="PHASE 2 CMS"
        badgeVariant="orange"
        icon={FileText}
      />

      {/* Section Tabs Navigation */}
      <div className="bg-white rounded-2xl p-2 border border-slate-200 shadow-2xs flex items-center gap-1.5 overflow-x-auto">
        <button
          onClick={() => setActiveTab("hero")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            activeTab === "hero"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Hero Section
        </button>

        <button
          onClick={() => setActiveTab("slides")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            activeTab === "slides"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Hero Slides ({formData.hero.slides.length})
        </button>

        <button
          onClick={() => setActiveTab("about")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            activeTab === "about"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          About & Owner Preview
        </button>

        <button
          onClick={() => setActiveTab("pillars")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            activeTab === "pillars"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Operational Pillars
        </button>

        <button
          onClick={() => setActiveTab("featured")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            activeTab === "featured"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Featured Solutions
        </button>

        <button
          onClick={() => setActiveTab("cta")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            activeTab === "cta"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Homepage CTA
        </button>
      </div>

      {/* TAB 1: HERO SECTION */}
      {activeTab === "hero" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Hero Header Copy</h3>
            <p className="text-xs text-slate-500 font-normal">
              Main hero copy and primary/secondary button labels displayed over the homepage carousel.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <AdminFormField label="Hero Eyebrow Text" required helperText="Upper category label (e.g. INTEGRATED TECHNICAL & ENGINEERING SOLUTIONS)">
              <AdminInput
                value={formData.hero.eyebrow}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hero: { ...formData.hero, eyebrow: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Main Heading" required helperText="Primary hero title displayed on homepage">
              <AdminTextarea
                rows={2}
                value={formData.hero.heading}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hero: { ...formData.hero, heading: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Hero Description" required helperText="Supporting summary text under hero heading">
              <AdminTextarea
                rows={3}
                value={formData.hero.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hero: { ...formData.hero, description: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <AdminFormField label="Primary CTA Label">
                <AdminInput
                  value={formData.hero.primaryCtaLabel}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      hero: { ...formData.hero, primaryCtaLabel: e.target.value },
                    })
                  }
                />
              </AdminFormField>

              <AdminFormField label="Primary CTA Link">
                <AdminInput
                  value={formData.hero.primaryCtaHref}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      hero: { ...formData.hero, primaryCtaHref: e.target.value },
                    })
                  }
                />
              </AdminFormField>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HERO SLIDES MANAGER */}
      {activeTab === "slides" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-[#0F172A]">Carousel Hero Slides</h3>
              <p className="text-xs text-slate-500 font-normal">
                Manage titles, descriptions, and media references for each business division slide in the 5s auto-rotating carousel.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {formData.hero.slides.map((slide, index) => (
              <div key={slide.id} className="p-5 bg-slate-50 border border-slate-200 rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-900 text-white text-xs font-mono font-bold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                      {slide.eyebrow} ({slide.accent.toUpperCase()})
                    </span>
                  </div>

                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-white border border-slate-200 rounded-md text-slate-600">
                    Image Ref: {slide.imageUrl}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AdminFormField label="Slide Title">
                    <AdminInput
                      value={slide.title}
                      onChange={(e) => {
                        const updatedSlides = [...formData.hero.slides];
                        updatedSlides[index] = { ...slide, title: e.target.value };
                        setFormData({ ...formData, hero: { ...formData.hero, slides: updatedSlides } });
                      }}
                    />
                  </AdminFormField>

                  <AdminFormField label="CTA Button Label">
                    <AdminInput
                      value={slide.ctaLabel}
                      onChange={(e) => {
                        const updatedSlides = [...formData.hero.slides];
                        updatedSlides[index] = { ...slide, ctaLabel: e.target.value };
                        setFormData({ ...formData, hero: { ...formData.hero, slides: updatedSlides } });
                      }}
                    />
                  </AdminFormField>

                  <AdminFormField label="Slide Description" className="md:col-span-2">
                    <AdminTextarea
                      rows={2}
                      value={slide.description}
                      onChange={(e) => {
                        const updatedSlides = [...formData.hero.slides];
                        updatedSlides[index] = { ...slide, description: e.target.value };
                        setFormData({ ...formData, hero: { ...formData.hero, slides: updatedSlides } });
                      }}
                    />
                  </AdminFormField>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: ABOUT PREVIEW */}
      {activeTab === "about" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">About & Leadership Preview Section</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage the homepage spotlight for Owner Dhanraj R.N. and Next Power System corporate philosophy.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <AdminFormField label="Section Eyebrow">
              <AdminInput
                value={formData.aboutPreview.eyebrow}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    aboutPreview: { ...formData.aboutPreview, eyebrow: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Section Heading">
              <AdminInput
                value={formData.aboutPreview.heading}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    aboutPreview: { ...formData.aboutPreview, heading: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Description">
              <AdminTextarea
                rows={3}
                value={formData.aboutPreview.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    aboutPreview: { ...formData.aboutPreview, description: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <AdminFormField label="Owner / Proprietor Name" required helperText="Confirmed Client Owner">
                <AdminInput
                  value={formData.aboutPreview.ownerName}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      aboutPreview: { ...formData.aboutPreview, ownerName: e.target.value },
                    })
                  }
                />
              </AdminFormField>

              <AdminFormField label="Owner Designation">
                <AdminInput
                  value={formData.aboutPreview.ownerTitle}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      aboutPreview: { ...formData.aboutPreview, ownerTitle: e.target.value },
                    })
                  }
                />
              </AdminFormField>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: OPERATIONAL PILLARS */}
      {activeTab === "pillars" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Why Choose Us (Operational Pillars)</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage the structural positioning cards on the homepage (Technical Approach, Service Focus, Multi-Domain, Customer Support).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {formData.whyChooseUs.pillars.map((pillar, idx) => (
              <div key={pillar.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-bold text-[#0F172A]">Pillar 0{idx + 1}</div>
                  <AdminToggle
                    label="Active"
                    checked={pillar.active}
                    onChange={(checked) => {
                      const updatedPillars = [...formData.whyChooseUs.pillars];
                      updatedPillars[idx] = { ...pillar, active: checked };
                      setFormData({
                        ...formData,
                        whyChooseUs: { ...formData.whyChooseUs, pillars: updatedPillars },
                      });
                    }}
                  />
                </div>

                <AdminFormField label="Pillar Title">
                  <AdminInput
                    value={pillar.title}
                    onChange={(e) => {
                      const updatedPillars = [...formData.whyChooseUs.pillars];
                      updatedPillars[idx] = { ...pillar, title: e.target.value };
                      setFormData({
                        ...formData,
                        whyChooseUs: { ...formData.whyChooseUs, pillars: updatedPillars },
                      });
                    }}
                  />
                </AdminFormField>

                <AdminFormField label="Description">
                  <AdminTextarea
                    rows={2}
                    value={pillar.description}
                    onChange={(e) => {
                      const updatedPillars = [...formData.whyChooseUs.pillars];
                      updatedPillars[idx] = { ...pillar, description: e.target.value };
                      setFormData({
                        ...formData,
                        whyChooseUs: { ...formData.whyChooseUs, pillars: updatedPillars },
                      });
                    }}
                  />
                </AdminFormField>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: FEATURED SOLUTIONS */}
      {activeTab === "featured" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Featured Solutions Cards</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage featured solution cards displayed on the homepage.
            </p>
          </div>

          <div className="space-y-4">
            {formData.featuredSolutions.solutions.map((item, idx) => (
              <div key={item.id} className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-700">Card 0{idx + 1}</span>
                  <AdminToggle
                    label="Visible"
                    checked={item.active}
                    onChange={(checked) => {
                      const updatedList = [...formData.featuredSolutions.solutions];
                      updatedList[idx] = { ...item, active: checked };
                      setFormData({
                        ...formData,
                        featuredSolutions: { ...formData.featuredSolutions, solutions: updatedList },
                      });
                    }}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <AdminFormField label="Card Title">
                    <AdminInput
                      value={item.title}
                      onChange={(e) => {
                        const updatedList = [...formData.featuredSolutions.solutions];
                        updatedList[idx] = { ...item, title: e.target.value };
                        setFormData({
                          ...formData,
                          featuredSolutions: { ...formData.featuredSolutions, solutions: updatedList },
                        });
                      }}
                    />
                  </AdminFormField>

                  <AdminFormField label="Target Link">
                    <AdminInput
                      value={item.href}
                      onChange={(e) => {
                        const updatedList = [...formData.featuredSolutions.solutions];
                        updatedList[idx] = { ...item, href: e.target.value };
                        setFormData({
                          ...formData,
                          featuredSolutions: { ...formData.featuredSolutions, solutions: updatedList },
                        });
                      }}
                    />
                  </AdminFormField>

                  <AdminFormField label="Description" className="sm:col-span-2">
                    <AdminTextarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const updatedList = [...formData.featuredSolutions.solutions];
                        updatedList[idx] = { ...item, description: e.target.value };
                        setFormData({
                          ...formData,
                          featuredSolutions: { ...formData.featuredSolutions, solutions: updatedList },
                        });
                      }}
                    />
                  </AdminFormField>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: HOMEPAGE CTA */}
      {activeTab === "cta" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Bottom Homepage CTA Section</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage the bottom call-to-action banner text and button label.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4">
            <AdminFormField label="Eyebrow Text">
              <AdminInput
                value={formData.ctaSection.eyebrow}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ctaSection: { ...formData.ctaSection, eyebrow: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Heading">
              <AdminInput
                value={formData.ctaSection.heading}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ctaSection: { ...formData.ctaSection, heading: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Description">
              <AdminTextarea
                rows={2}
                value={formData.ctaSection.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    ctaSection: { ...formData.ctaSection, description: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminFormField label="CTA Button Label">
                <AdminInput
                  value={formData.ctaSection.ctaLabel}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ctaSection: { ...formData.ctaSection, ctaLabel: e.target.value },
                    })
                  }
                />
              </AdminFormField>

              <AdminFormField label="CTA Button Link">
                <AdminInput
                  value={formData.ctaSection.ctaHref}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      ctaSection: { ...formData.ctaSection, ctaHref: e.target.value },
                    })
                  }
                />
              </AdminFormField>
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
