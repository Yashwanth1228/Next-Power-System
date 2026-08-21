import React from "react";
import { Button } from "@/components/ui/Button";
import { Save, RefreshCw, CheckCircle2, AlertCircle } from "lucide-react";

interface AdminSaveBarProps {
  isDirty: boolean;
  isSaving: boolean;
  saveSuccess?: boolean;
  saveError?: string;
  onSave: () => void;
  onCancel: () => void;
}

export const AdminSaveBar: React.FC<AdminSaveBarProps> = ({
  isDirty,
  isSaving,
  saveSuccess,
  saveError,
  onSave,
  onCancel,
}) => {
  if (!isDirty && !isSaving && !saveSuccess && !saveError) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 lg:left-72 lg:right-8 z-40 bg-slate-900 text-white rounded-2xl p-4 shadow-2xl border border-slate-800 flex items-center justify-between animate-in slide-in-from-bottom-4 duration-200">
      <div className="flex items-center gap-3">
        {saveSuccess && (
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Changes saved successfully!</span>
          </div>
        )}

        {saveError && (
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-400">
            <AlertCircle className="w-4 h-4" />
            <span>{saveError}</span>
          </div>
        )}

        {!saveSuccess && !saveError && isDirty && (
          <div className="flex items-center gap-2 text-xs text-slate-300 font-medium">
            <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
            <span>You have unsaved changes on this form.</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSaving}
          className="px-4 py-2 text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800 rounded-xl transition-colors disabled:opacity-50"
        >
          Cancel
        </button>

        <Button
          type="button"
          onClick={onSave}
          disabled={isSaving || !isDirty}
          variant="primary"
          size="sm"
          className="rounded-xl font-semibold shadow-md"
        >
          {isSaving ? (
            <span className="flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              <span>Saving...</span>
            </span>
          ) : (
            <span className="flex items-center gap-1.5">
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </span>
          )}
        </Button>
      </div>
    </div>
  );
};
