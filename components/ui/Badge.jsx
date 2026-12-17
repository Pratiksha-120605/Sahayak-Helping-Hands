import React from "react";

const BADGE_VARIANTS = {
  accent: "bg-brand-accent text-brand-accent-text border-emerald-200",
  success: "bg-emerald-50 text-emerald-800 border-emerald-200",
  warning: "bg-amber-50 text-amber-800 border-amber-200",
  error: "bg-red-50 text-red-800 border-red-200",
  info: "bg-teal-50 text-teal-800 border-teal-200",
  neutral: "bg-slate-100 text-slate-700 border-slate-200",
};

const Badge = ({ children, variant = "neutral", className = "" }) => (
  <span
    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize ${BADGE_VARIANTS[variant]} ${className}`}
  >
    {children}
  </span>
);

export default Badge;
