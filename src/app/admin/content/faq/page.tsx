"use client";

import React, { useState, useEffect } from "react";
import { FAQSectionContent, FAQItem, FAQCategory } from "@/types/faq";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Save,
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  HelpCircle,
  MessageSquare,
  Sparkles,
} from "lucide-react";

export default function AdminFAQCMSPage() {
  const [faqSection, setFaqSection] = useState<FAQSectionContent | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // FAQ Item Modal State
  const [itemModalOpen, setItemModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<FAQItem | null>(null);
  const [itemForm, setItemForm] = useState<{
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

  const fetchFAQData = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/admin/cms/faq");
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.data) {
          setFaqSection(data.data);
        }
      }
    } catch {
      setMessage({ type: "error", text: "Failed to load Questions & Answers section data." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFAQData();
  }, []);

  const handleSaveSection = async () => {
    if (!faqSection) return;
    try {
      setSaving(true);
      setMessage(null);
      const res = await fetch("/api/admin/cms/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "updateSection",
          section: {
            enabled: faqSection.enabled,
            eyebrow: faqSection.eyebrow,
            title: faqSection.title,
            description: faqSection.description,
            ctaLabel: faqSection.ctaLabel,
            ctaHref: faqSection.ctaHref,
          },
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setMessage({ type: "success", text: "Questions & Answers section settings updated successfully." });
        setFaqSection(data.data);
      } else {
        setMessage({ type: "error", text: data.message || "Failed to update FAQ section settings." });
      }
    } catch {
      setMessage({ type: "error", text: "Error saving FAQ section settings." });
    } finally {
      setSaving(false);
    }
  };

  const handleOpenItemModal = (item?: FAQItem) => {
    if (item) {
      setEditingItem(item);
      setItemForm({
        question: item.question,
        answer: item.answer,
        category: item.category,
        displayOrder: item.displayOrder,
        active: item.active,
      });
    } else {
      setEditingItem(null);
      setItemForm({
        question: "",
        answer: "",
        category: "General",
        displayOrder: (faqSection?.items?.length || 0) + 1,
        active: true,
      });
    }
    setItemModalOpen(true);
  };

  const handleSaveItem = async () => {
    if (!itemForm.question.trim() || !itemForm.answer.trim()) {
      alert("Please provide both Question and Answer for the FAQ item.");
      return;
    }

    try {
      setSaving(true);
      const action = editingItem ? "updateItem" : "createItem";
      const payload = {
        action,
        itemId: editingItem?.id,
        item: itemForm,
      };

      const res = await fetch("/api/admin/cms/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setItemModalOpen(false);
        fetchFAQData();
        setMessage({
          type: "success",
          text: editingItem ? "FAQ item updated." : "FAQ item created.",
        });
      } else {
        alert(data.message || "Failed to save FAQ item.");
      }
    } catch {
      alert("Error saving FAQ item.");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this FAQ entry?")) return;
    try {
      setSaving(true);
      const res = await fetch("/api/admin/cms/faq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "deleteItem", itemId: id }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchFAQData();
        setMessage({ type: "success", text: "FAQ item deleted." });
      }
    } catch {
      alert("Error deleting FAQ item.");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !faqSection) {
    return (
      <div className="p-8 text-center space-y-4">
        <div className="w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        <div className="text-sm font-mono text-slate-500">Loading Questions & Answers CMS...</div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-12 select-none">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="orange">Phase 15 CMS</Badge>
            <span className="text-xs font-mono text-slate-500">Homepage Questions & Answers</span>
          </div>
          <h1 className="text-2xl font-bold text-[#0F172A]">Questions & Answers CMS</h1>
          <p className="text-xs text-slate-500 font-mono mt-1">
            Manage homepage FAQ copy, accordion questions, categories, ordering, and active states.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            onClick={handleSaveSection}
            disabled={saving}
            variant="primary"
            size="md"
            className="inline-flex items-center gap-2 rounded-xl font-semibold shadow-md"
          >
            <Save className="w-4 h-4" />
            <span>{saving ? "Saving..." : "Save Section Settings"}</span>
          </Button>
        </div>
      </div>

      {message && (
        <div
          className={`p-4 rounded-xl border text-xs font-mono font-medium flex items-center justify-between ${
            message.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <span>{message.text}</span>
          <button onClick={() => setMessage(null)} className="text-slate-400 hover:text-slate-600">
            ✕
          </button>
        </div>
      )}

      {/* Section Global Settings */}
      <Card className="p-6 bg-white border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-[#0F172A]">Section Controls & Content</h2>
            <p className="text-xs text-slate-500">Enable or disable the Questions & Answers section on the public homepage.</p>
          </div>

          <button
            type="button"
            onClick={() => setFaqSection({ ...faqSection, enabled: !faqSection.enabled })}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all border ${
              faqSection.enabled
                ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                : "bg-slate-100 border-slate-300 text-slate-600"
            }`}
          >
            {faqSection.enabled ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            <span>{faqSection.enabled ? "Section Enabled" : "Section Disabled"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
              Eyebrow Badge Text
            </label>
            <input
              type="text"
              value={faqSection.eyebrow}
              onChange={(e) => setFaqSection({ ...faqSection, eyebrow: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="QUESTIONS & ANSWERS"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
              Section Title
            </label>
            <input
              type="text"
              value={faqSection.title}
              onChange={(e) => setFaqSection({ ...faqSection, title: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="Frequently Asked Questions"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
              Section Description
            </label>
            <textarea
              rows={3}
              value={faqSection.description}
              onChange={(e) => setFaqSection({ ...faqSection, description: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="Concise, factual explanation of common queries."
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
              CTA Button Label
            </label>
            <input
              type="text"
              value={faqSection.ctaLabel}
              onChange={(e) => setFaqSection({ ...faqSection, ctaLabel: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="Still Have Questions? Get in Touch"
            />
          </div>

          <div>
            <label className="block text-xs font-mono font-bold text-slate-700 uppercase mb-1">
              CTA Destination Link
            </label>
            <input
              type="text"
              value={faqSection.ctaHref}
              onChange={(e) => setFaqSection({ ...faqSection, ctaHref: e.target.value })}
              className="w-full px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
              placeholder="/contact"
            />
          </div>
        </div>
      </Card>

      {/* FAQ Items Management */}
      <Card className="p-6 bg-white border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="text-lg font-bold text-[#0F172A]">FAQ Accordion Items</h2>
            <p className="text-xs text-slate-500">Create, edit, or reorder questions displayed inside the FAQ accordion.</p>
          </div>

          <Button
            onClick={() => handleOpenItemModal()}
            variant="secondary"
            size="sm"
            className="inline-flex items-center gap-1.5 rounded-xl font-semibold"
          >
            <Plus className="w-4 h-4" />
            <span>Add FAQ Entry</span>
          </Button>
        </div>

        <div className="space-y-4">
          {(faqSection.items || []).map((item) => (
            <div
              key={item.id}
              className="p-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="space-y-1.5 flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-orange-600 bg-orange-50 border border-orange-200 px-2 py-0.5 rounded">
                    Order #{item.displayOrder}
                  </span>
                  <Badge variant="outline" className="text-[10px] bg-white border-slate-200 text-slate-600">
                    {item.category}
                  </Badge>
                  <Badge variant={item.active ? "ev" : "outline"} className="text-[10px]">
                    {item.active ? "Active" : "Inactive"}
                  </Badge>
                </div>
                <h3 className="text-sm font-bold text-[#0F172A] flex items-center gap-2">
                  <HelpCircle className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>{item.question}</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed pl-6">{item.answer}</p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleOpenItemModal(item)}
                  className="p-2 text-slate-600 hover:text-orange-600 hover:bg-orange-50 rounded-xl transition-colors"
                  title="Edit FAQ"
                >
                  <Edit2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleDeleteItem(item.id)}
                  className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                  title="Delete FAQ"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Modal for Creating / Editing FAQ Item */}
      {itemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-xs">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-lg w-full p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="text-base font-bold text-[#0F172A]">
                {editingItem ? "Edit FAQ Entry" : "Add FAQ Entry"}
              </h3>
              <button
                onClick={() => setItemModalOpen(false)}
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
                  value={itemForm.question}
                  onChange={(e) => setItemForm({ ...itemForm, question: e.target.value })}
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
                  value={itemForm.answer}
                  onChange={(e) => setItemForm({ ...itemForm, answer: e.target.value })}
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
                    value={itemForm.category}
                    onChange={(e) => setItemForm({ ...itemForm, category: e.target.value as FAQCategory })}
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
                    value={itemForm.displayOrder}
                    onChange={(e) => setItemForm({ ...itemForm, displayOrder: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="faqActive"
                  checked={itemForm.active}
                  onChange={(e) => setItemForm({ ...itemForm, active: e.target.checked })}
                  className="rounded text-orange-600 focus:ring-orange-500"
                />
                <label htmlFor="faqActive" className="font-mono text-slate-700 font-bold">
                  Active (Display inside Accordion)
                </label>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
              <Button onClick={() => setItemModalOpen(false)} variant="outline" size="sm">
                Cancel
              </Button>
              <Button onClick={handleSaveItem} variant="primary" size="sm">
                {editingItem ? "Update Entry" : "Create Entry"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
