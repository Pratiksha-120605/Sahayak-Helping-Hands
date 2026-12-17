import React from "react";

export const Card = ({ children, className = "" }) => (
  <div
    className={`bg-brand-surface border border-brand-border rounded-2xl shadow-sm ${className}`}
  >
    {children}
  </div>
);

export const StatCard = ({ label, value, helper, icon }) => (
  <Card className="p-6 flex items-start justify-between gap-4">
    <div>
      <p className="text-sm font-medium text-brand-muted">{label}</p>
      <p className="mt-2 text-3xl font-bold text-brand-text font-display">
        {value}
      </p>
      {helper && <p className="mt-1 text-xs text-brand-muted">{helper}</p>}
    </div>
    {icon && (
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-accent text-brand-primary">
        {icon}
      </div>
    )}
  </Card>
);
