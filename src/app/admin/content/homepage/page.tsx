"use client";

import React, { useState, useEffect } from "react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AdminFormField } from "@/components/admin/AdminFormField";
import { AdminInput } from "@/components/admin/AdminInput";
import { AdminTextarea } from "@/components/admin/AdminTextarea";
import { AdminToggle } from "@/components/admin/AdminToggle";
import { AdminSaveBar } from "@/components/admin/AdminSaveBar";
import { HomepageContentData } from "@/lib/cms/cmsTypes";
import { FAQItem, FAQCategory } from "@/types/faq";
import { FileText, Plus, Trash2, Edit2, HelpCircle, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

export default function AdminHomepageContentPage() {
  const [formData, setFormData] = useState<HomepageContentData | null>(null);
  const [initialData, setInitialData] = useState<HomepageContentData | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [activeTab, setActiveTab] = useState<
    "hero" | "slides" | "about" | "pillars" | "featured" | "cta" | "faq"
  >("hero");

  // FAQ Modal state
  const [faqModalOpen, setFaqModalOpen] = useState(false);
  const [editingFaqItem, setEditingFaqItem] = useState<FAQItem | null>(null);
  const [faqForm, setFaqForm] = useState<{
    question: string;
    answer: string;
    category: FAQCategory | string;
    displayOrder: number;
    active: boolean;
  }>({
    question: "",
    answer: "",
    category: "General",
    displayOrder: 1,
    active: true,
  });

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

  const handleOpenFaqModal = (item?: FAQItem) => {
    const items = formData?.faqSection?.items || [];
    if (item) {
      setEditingFaqItem(item);
      setFaqForm({
        question: item.question,
        answer: item.answer,
        category: item.category,
        displayOrder: item.displayOrder,
        active: item.active,
      });
    } else {
      setEditingFaqItem(null);
      setFaqForm({
        question: "",
        answer: "",
        category: "General",
        displayOrder: items.length + 1,
        active: true,
      });
    }
    setFaqModalOpen(true);
  };

  const handleSaveFaqItem = () => {
    if (!formData || !faqForm.question.trim() || !faqForm.answer.trim()) {
      alert("Please enter both Question and Answer.");
      return;
    }

    const currentFaq = formData.faqSection || {
      enabled: true,
      eyebrow: "QUESTIONS & ANSWERS",
      title: "Frequently Asked Questions",
      description: "",
      ctaLabel: "",
      ctaHref: "/contact",
      items: [],
    };

    const currentItems = [...(currentFaq.items || [])];

    if (editingFaqItem) {
      const idx = currentItems.findIndex((i: FAQItem) => i.id === editingFaqItem.id);
      if (idx !== -1) {
        currentItems[idx] = { ...editingFaqItem, ...faqForm };
      }
    } else {
      const newItem: FAQItem = {
        id: `faq-${Date.now()}`,
        ...faqForm,
      };
      currentItems.push(newItem);
    }

    setFormData({
      ...formData,
      faqSection: {
        ...currentFaq,
        items: currentItems,
      },
    });

    setFaqModalOpen(false);
  };

  const handleDeleteFaqItem = (id: string) => {
    if (!formData || !confirm("Are you sure you want to remove this FAQ item?")) return;
    const currentFaq = formData.faqSection || { items: [] };
    const updatedItems = (currentFaq.items || []).filter((i: FAQItem) => i.id !== id);

    setFormData({
      ...formData,
      faqSection: {
        ...currentFaq,
        items: updatedItems,
      },
    });
  };

  if (loading || !formData) {
    return (
      <div className="p-8 text-center space-y-3">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-xs text-slate-500 font-mono">Loading Homepage CMS Editor...</div>
      </div>
    );
  }

  const faqItems = formData.faqSection?.items || [];

  return (
    <div className="space-y-6 pb-20">
      <AdminPageHeader
        title="Homepage Content Management"
        description="Edit structured text, hero carousel slides, about preview, operational pillars, CTA sections, and Questions & Answers (FAQ) for the main homepage."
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

        <button
          onClick={() => setActiveTab("faq")}
          className={`px-4 py-2 text-xs font-bold rounded-xl transition-all whitespace-nowrap ${
            activeTab === "faq"
              ? "bg-[#0F172A] text-white shadow-xs"
              : "text-slate-600 hover:bg-slate-100"
          }`}
        >
          Questions & Answers (FAQ)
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

            <AdminFormField label="Main Heading" required>
              <AdminInput
                value={formData.hero.heading}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hero: { ...formData.hero, heading: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Description Paragraph" required>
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

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

              <AdminFormField label="Secondary CTA Label">
                <AdminInput
                  value={formData.hero.secondaryCtaLabel}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      hero: { ...formData.hero, secondaryCtaLabel: e.target.value },
                    })
                  }
                />
              </AdminFormField>

              <AdminFormField label="Secondary CTA Link">
                <AdminInput
                  value={formData.hero.secondaryCtaHref}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      hero: { ...formData.hero, secondaryCtaHref: e.target.value },
                    })
                  }
                />
              </AdminFormField>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: HERO CAROUSEL SLIDES */}
      {activeTab === "slides" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Carousel Hero Slides</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage titles, descriptions, and media references for each business division slide in the 5s auto-rotating carousel.
            </p>
          </div>

          <div className="space-y-6">
            {(formData.hero.slides || []).map((slide: any, index: number) => (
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
                    Slide ID: {slide.id}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4">
                  <AdminFormField label="Slide Title">
                    <AdminInput
                      value={slide.title}
                      onChange={(e) => {
                        const updatedSlides = [...formData.hero.slides];
                        updatedSlides[index] = { ...slide, title: e.target.value };
                        setFormData({
                          ...formData,
                          hero: { ...formData.hero, slides: updatedSlides },
                        });
                      }}
                    />
                  </AdminFormField>

                  <AdminFormField label="Slide Subtitle">
                    <AdminTextarea
                      rows={2}
                      value={slide.subtitle}
                      onChange={(e) => {
                        const updatedSlides = [...formData.hero.slides];
                        updatedSlides[index] = { ...slide, subtitle: e.target.value };
                        setFormData({
                          ...formData,
                          hero: { ...formData.hero, slides: updatedSlides },
                        });
                      }}
                    />
                  </AdminFormField>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AdminFormField label="Background Image URL / Asset Path">
                      <AdminInput
                        value={slide.imageUrl}
                        onChange={(e) => {
                          const updatedSlides = [...formData.hero.slides];
                          updatedSlides[index] = { ...slide, imageUrl: e.target.value };
                          setFormData({
                            ...formData,
                            hero: { ...formData.hero, slides: updatedSlides },
                          });
                        }}
                      />
                    </AdminFormField>

                    <AdminFormField label="CTA Target Link">
                      <AdminInput
                        value={slide.ctaHref}
                        onChange={(e) => {
                          const updatedSlides = [...formData.hero.slides];
                          updatedSlides[index] = { ...slide, ctaHref: e.target.value };
                          setFormData({
                            ...formData,
                            hero: { ...formData.hero, slides: updatedSlides },
                          });
                        }}
                      />
                    </AdminFormField>
                  </div>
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
            <h3 className="text-lg font-extrabold text-[#0F172A]">About & Leadership Preview</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage eyebrow, heading, narrative description, owner details, and CTA for the homepage company preview section.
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

            <AdminFormField label="Main Heading">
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

            <AdminFormField label="Summary Paragraph">
              <AdminTextarea
                rows={4}
                value={formData.aboutPreview.description}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    aboutPreview: { ...formData.aboutPreview, description: e.target.value },
                  })
                }
              />
            </AdminFormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <AdminFormField label="Owner / Proprietor Name">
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

              <AdminFormField label="Owner Title">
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

              <AdminFormField label="Owner Photograph Image Path">
                <AdminInput
                  value={formData.aboutPreview.ownerImageRef}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      aboutPreview: { ...formData.aboutPreview, ownerImageRef: e.target.value },
                    })
                  }
                />
              </AdminFormField>

              <AdminFormField label="CTA Button Label">
                <AdminInput
                  value={formData.aboutPreview.ctaLabel}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      aboutPreview: { ...formData.aboutPreview, ctaLabel: e.target.value },
                    })
                  }
                />
              </AdminFormField>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: WHY CHOOSE US PILLARS */}
      {activeTab === "pillars" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Why Choose Us (Operational Pillars)</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage the 4 core engineering pillars displayed in the Why Choose Us section.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(formData.whyChooseUs.pillars || []).map((pillar: any, idx: number) => (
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
            {(formData.featuredSolutions.solutions || []).map((item: any, idx: number) => (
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

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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

                  <AdminFormField label="Image Reference Path">
                    <AdminInput
                      value={item.imageRef}
                      onChange={(e) => {
                        const updatedList = [...formData.featuredSolutions.solutions];
                        updatedList[idx] = { ...item, imageRef: e.target.value };
                        setFormData({
                          ...formData,
                          featuredSolutions: { ...formData.featuredSolutions, solutions: updatedList },
                        });
                      }}
                    />
                  </AdminFormField>
                </div>

                <AdminFormField label="Card Summary">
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
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: HOMEPAGE CTA */}
      {activeTab === "cta" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="space-y-1 pb-4 border-b border-slate-100">
            <h3 className="text-lg font-extrabold text-[#0F172A]">Bottom Enquiry CTA Banner</h3>
            <p className="text-xs text-slate-500 font-normal">
              Manage eyebrow, title, description, and button details for the primary bottom CTA section on the homepage.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <AdminFormField label="CTA Eyebrow">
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

            <AdminFormField label="Main Heading">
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

            <AdminFormField label="Description Paragraph">
              <AdminTextarea
                rows={3}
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

      {/* TAB 7: QUESTIONS & ANSWERS (FAQ) */}
      {activeTab === "faq" && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-2xs space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <div className="space-y-1">
              <h3 className="text-lg font-extrabold text-[#0F172A]">Questions & Answers (FAQ) Section</h3>
              <p className="text-xs text-slate-500 font-normal">
                Manage section titles and accordion questions displayed on the homepage.
              </p>
            </div>

            <AdminToggle
              label="Enable FAQ Section"
              checked={formData.faqSection?.enabled !== false}
              onChange={(checked) =>
                setFormData({
                  ...formData,
                  faqSection: {
                    ...(formData.faqSection || {}),
                    enabled: checked,
                  },
                })
              }
            />
          </div>

          {/* Section Header Controls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 p-5 bg-slate-50 border border-slate-200 rounded-2xl">
            <AdminFormField label="Eyebrow Badge Text">
              <AdminInput
                value={formData.faqSection?.eyebrow || "QUESTIONS & ANSWERS"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    faqSection: {
                      ...(formData.faqSection || {}),
                      eyebrow: e.target.value,
                    },
                  })
                }
              />
            </AdminFormField>

            <AdminFormField label="Section Title">
              <AdminInput
                value={formData.faqSection?.title || "Frequently Asked Questions"}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    faqSection: {
                      ...(formData.faqSection || {}),
                      title: e.target.value,
                    },
                  })
                }
              />
            </AdminFormField>

            <div className="sm:col-span-2">
              <AdminFormField label="Section Description">
                <AdminTextarea
                  rows={2}
                  value={formData.faqSection?.description || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      faqSection: {
                        ...(formData.faqSection || {}),
                        description: e.target.value,
                      },
                    })
                  }
                />
              </AdminFormField>
            </div>
          </div>

          {/* FAQ Accordion List Management */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-[#0F172A]">FAQ Accordion Questions ({faqItems.length})</h4>
              <Button
                type="button"
                onClick={() => handleOpenFaqModal()}
                variant="secondary"
                size="sm"
                className="inline-flex items-center gap-1.5 rounded-xl font-semibold text-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Add FAQ Question</span>
              </Button>
            </div>

            {faqItems.length === 0 ? (
              <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-500 font-mono">
                No FAQ items added yet. Click &apos;Add FAQ Question&apos; to create one.
              </div>
            ) : (
              <div className="space-y-3">
                {faqItems.map((item: FAQItem) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-2xl border border-slate-200 bg-slate-50/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold text-orange-600 bg-orange-50 border border-orange-200 px-1.5 py-0.5 rounded">
                          Order #{item.displayOrder}
                        </span>
                        <Badge variant="outline" className="text-[10px] bg-white border-slate-200 text-slate-600">
                          {item.category}
                        </Badge>
                        <Badge variant={item.active !== false ? "ev" : "outline"} className="text-[10px]">
                          {item.active !== false ? "Active" : "Inactive"}
                        </Badge>
                      </div>

                      <h5 className="text-xs font-bold text-[#0F172A] flex items-center gap-2 mt-1">
                        <HelpCircle className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                        <span>{item.question}</span>
                      </h5>
                      <p className="text-[11px] text-slate-600 leading-relaxed pl-5">{item.answer}</p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleOpenFaqModal(item)}
                        className="p-2 text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors"
                        title="Edit Question"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteFaqItem(item.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                        title="Delete Question"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Modal for Creating / Editing FAQ Item inside Homepage CMS */}
      {faqModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-[#0F172A]">
                {editingFaqItem ? "Edit FAQ Question" : "Add FAQ Question"}
              </h3>
              <button
                onClick={() => setFaqModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <label className="block font-mono font-bold text-slate-700 uppercase mb-1">
                  Question
                </label>
                <input
                  type="text"
                  value={faqForm.question}
                  onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  placeholder="e.g. What services does Next Power System provide?"
                />
              </div>

              <div>
                <label className="block font-mono font-bold text-slate-700 uppercase mb-1">
                  Answer
                </label>
                <textarea
                  rows={4}
                  value={faqForm.answer}
                  onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                  className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  placeholder="Clear, factual answer matching confirmed company operations."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-mono font-bold text-slate-700 uppercase mb-1">
                    Category Tag
                  </label>
                  <select
                    value={faqForm.category}
                    onChange={(e) => setFaqForm({ ...faqForm, category: e.target.value as FAQCategory })}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  >
                    <option value="General">General</option>
                    <option value="Telecom Services">Telecom Services</option>
                    <option value="EV Conversion">EV Conversion</option>
                    <option value="UPS Solutions">UPS Solutions</option>
                    <option value="Tailored Garments">Tailored Garments</option>
                    <option value="Contact & Support">Contact & Support</option>
                  </select>
                </div>

                <div>
                  <label className="block font-mono font-bold text-slate-700 uppercase mb-1">
                    Display Order
                  </label>
                  <input
                    type="number"
                    value={faqForm.displayOrder}
                    onChange={(e) => setFaqForm({ ...faqForm, displayOrder: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="faqActiveCheck"
                  checked={faqForm.active}
                  onChange={(e) => setFaqForm({ ...faqForm, active: e.target.checked })}
                  className="rounded text-orange-600 focus:ring-orange-500"
                />
                <label htmlFor="faqActiveCheck" className="font-mono text-slate-700 font-bold">
                  Active (Visible on Homepage Accordion)
                </label>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <Button onClick={() => setFaqModalOpen(false)} variant="outline" size="sm">
                Cancel
              </Button>
              <Button onClick={handleSaveFaqItem} variant="primary" size="sm">
                {editingFaqItem ? "Apply Changes" : "Add Question"}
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
