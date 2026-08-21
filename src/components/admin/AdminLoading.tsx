import React from "react";

export const AdminLoading: React.FC = () => {
  return (
    <div className="p-6 sm:p-8 space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="h-8 bg-slate-200 rounded-xl w-64" />
      <div className="h-4 bg-slate-200 rounded-lg w-96 max-w-full" />

      {/* Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-32 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div className="h-4 bg-slate-200 rounded w-24" />
            <div className="h-8 bg-slate-300 rounded w-16" />
            <div className="h-3 bg-slate-100 rounded w-36" />
          </div>
        ))}
      </div>

      {/* Content Box Skeleton */}
      <div className="h-64 bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
        <div className="h-5 bg-slate-200 rounded w-48" />
        <div className="h-32 bg-slate-100 rounded-xl w-full" />
      </div>
    </div>
  );
};
