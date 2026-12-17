import React from "react";

const ALERT_VARIANTS = {
  success: "bg-emerald-50 border-emerald-200 text-emerald-900",
  warning: "bg-amber-50 border-amber-200 text-amber-900",
  error: "bg-red-50 border-red-200 text-red-900",
  info: "bg-teal-50 border-teal-200 text-teal-900",
};

export const Alert = ({ variant = "info", title, children, className = "" }) => (
  <div
    role="alert"
    className={`rounded-xl border p-4 text-sm ${ALERT_VARIANTS[variant]} ${className}`}
  >
    {title && <p className="font-semibold mb-1">{title}</p>}
    <div>{children}</div>
  </div>
);

export const LoadingState = ({ label = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <div
      className="h-8 w-8 animate-spin rounded-full border-3 border-brand-border border-t-brand-primary mb-3"
      style={{ borderWidth: "3px" }}
      aria-hidden="true"
    />
    <p className="text-sm font-medium text-brand-muted">{label}</p>
  </div>
);

export const EmptyState = ({ title, description, action }) => (
  <div className="bg-brand-surface border border-brand-border rounded-2xl p-10 text-center">
    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-accent text-brand-primary">
      <svg
        className="h-6 w-6"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.8}
          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
        />
      </svg>
    </div>
    <h3 className="text-base font-semibold text-brand-text">{title}</h3>
    {description && (
      <p className="mt-1 text-sm text-brand-muted max-w-md mx-auto">
        {description}
      </p>
    )}
    {action && <div className="mt-5">{action}</div>}
  </div>
);
