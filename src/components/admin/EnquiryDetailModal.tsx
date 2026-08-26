"use client";

import React, { useState } from "react";
import { Enquiry, EnquiryStatus, EnquiryPriority } from "@/lib/cms/cmsTypes";
import { AdminFormField } from "./AdminFormField";
import { AdminSelect } from "./AdminSelect";
import { AdminStatusBadge } from "./AdminStatusBadge";
import { Button } from "@/components/ui/Button";
import { X, Mail, Phone, Building, Calendar, Clock, MessageSquare, Plus, Archive, ShieldCheck } from "lucide-react";

interface EnquiryDetailModalProps {
  enquiry: Enquiry | null;
  onClose: () => void;
  onUpdateStatus: (id: string, status: EnquiryStatus) => void;
  onUpdatePriority: (id: string, priority: EnquiryPriority) => void;
  onAddNote: (id: string, noteText: string) => void;
  onArchive: (id: string) => void;
}

export const EnquiryDetailModal: React.FC<EnquiryDetailModalProps> = ({
  enquiry,
  onClose,
  onUpdateStatus,
  onUpdatePriority,
  onAddNote,
  onArchive,
}) => {
  const [newNoteText, setNewNoteText] = useState("");
  const [submittingNote, setSubmittingNote] = useState(false);

  if (!enquiry) return null;

  const handleAddNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim()) return;
    setSubmittingNote(true);
    onAddNote(enquiry.id, newNoteText);
    setNewNoteText("");
    setSubmittingNote(false);
  };

  const getPriorityBadge = (priority: EnquiryPriority) => {
    switch (priority) {
      case "urgent":
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-rose-100 text-rose-800 rounded-md">URGENT</span>;
      case "high":
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-orange-100 text-orange-800 rounded-md">HIGH</span>;
      case "low":
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-slate-100 text-slate-600 rounded-md">LOW</span>;
      default:
        return <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-blue-100 text-blue-800 rounded-md">NORMAL</span>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs" onClick={onClose} />

      <div className="relative z-10 bg-white rounded-3xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 sm:p-8 space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-extrabold text-[#0F172A]">{enquiry.name}</h3>
              <AdminStatusBadge status={enquiry.status} />
              {getPriorityBadge(enquiry.priority)}
            </div>
            <div className="text-xs font-mono text-slate-400">
              ID: {enquiry.id} | Division: <span className="font-bold text-slate-700 uppercase">{enquiry.divisionLabel}</span>
            </div>
          </div>

          <button onClick={onClose} className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Contact Info Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-mono text-slate-700">
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-purple-600 shrink-0" />
            <a href={`mailto:${enquiry.email}`} className="hover:underline font-bold truncate">
              {enquiry.email}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Phone className="w-4 h-4 text-cyan-600 shrink-0" />
            <a href={`tel:${enquiry.phone}`} className="hover:underline font-bold">
              {enquiry.phone}
            </a>
          </div>

          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-slate-400 shrink-0" />
            <span className="truncate">{enquiry.company || "Individual Client"}</span>
          </div>
        </div>

        {/* Visitor Requirement Message Body */}
        <div className="space-y-2">
          <div className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-orange-600" />
            <span>Visitor Message Details</span>
          </div>
          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-800 leading-relaxed font-normal whitespace-pre-wrap">
            {enquiry.message}
          </div>
        </div>

        {/* Admin Controls Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-orange-50/50 border border-orange-200/80 rounded-2xl">
          <AdminFormField label="Enquiry Status">
            <AdminSelect
              value={enquiry.status}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                onUpdateStatus(enquiry.id, e.target.value as EnquiryStatus)
              }
              options={[
                { label: "NEW", value: "new" },
                { label: "CONTACTED", value: "contacted" },
                { label: "IN PROGRESS", value: "in_progress" },
                { label: "RESOLVED", value: "resolved" },
                { label: "ARCHIVED", value: "archived" },
              ]}
            />
          </AdminFormField>

          <AdminFormField label="Enquiry Priority">
            <AdminSelect
              value={enquiry.priority}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
                onUpdatePriority(enquiry.id, e.target.value as EnquiryPriority)
              }
              options={[
                { label: "LOW", value: "low" },
                { label: "NORMAL", value: "normal" },
                { label: "HIGH", value: "high" },
                { label: "URGENT", value: "urgent" },
              ]}
            />
          </AdminFormField>
        </div>

        {/* Timestamps Info */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-slate-500 pt-1">
          <div className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5" />
            <span>Submitted: {new Date(enquiry.createdAt).toLocaleString()}</span>
          </div>

          {enquiry.contactedAt && (
            <div className="flex items-center gap-1 text-cyan-700">
              <Clock className="w-3.5 h-3.5" />
              <span>Contacted: {new Date(enquiry.contactedAt).toLocaleString()}</span>
            </div>
          )}

          {enquiry.resolvedAt && (
            <div className="flex items-center gap-1 text-emerald-700">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Resolved: {new Date(enquiry.resolvedAt).toLocaleString()}</span>
            </div>
          )}
        </div>

        {/* Internal Admin Notes Section */}
        <div className="space-y-3 pt-2 border-t border-slate-100">
          <h4 className="text-xs font-bold text-[#0F172A] uppercase tracking-wider font-mono">
            Internal Admin Notes (Private)
          </h4>

          {/* Notes History */}
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {!Array.isArray(enquiry.internalNotes) || enquiry.internalNotes.length === 0 ? (
              <div className="text-xs text-slate-400 italic">No internal notes added yet.</div>
            ) : (
              (enquiry.internalNotes as any[]).map((note: any) => (
                <div key={note.id || Math.random()} className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                    <span className="font-bold text-slate-700">{note.createdBy || "System"}</span>
                    <span>{note.createdAt ? new Date(note.createdAt).toLocaleString() : ""}</span>
                  </div>
                  <p className="text-slate-700">{note.text || note}</p>
                </div>
              ))
            )}
          </div>

          {/* Add Note Form */}
          <form onSubmit={handleAddNoteSubmit} className="flex gap-2">
            <input
              type="text"
              value={newNoteText}
              onChange={(e) => setNewNoteText(e.target.value)}
              placeholder="Add internal note for administrative tracking..."
              className="flex-1 px-3.5 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <Button
              type="submit"
              disabled={submittingNote || !newNoteText.trim()}
              variant="outline"
              size="sm"
              className="rounded-xl font-semibold text-xs shrink-0"
            >
              <Plus className="w-3.5 h-3.5 mr-1" />
              Add Note
            </Button>
          </form>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <Button
            onClick={() => onArchive(enquiry.id)}
            variant="outline"
            size="sm"
            className="rounded-xl font-semibold text-xs text-amber-700 border-amber-200 bg-amber-50 hover:bg-amber-100"
          >
            <Archive className="w-3.5 h-3.5 mr-1.5" />
            Archive Enquiry
          </Button>

          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
