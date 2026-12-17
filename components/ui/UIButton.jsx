import React from "react";

const VARIANT_STYLES = {
  primary:
    "bg-brand-primary text-white hover:bg-brand-primary-hover shadow-sm focus-visible:ring-emerald-700/30",
  secondary:
    "bg-brand-secondary text-white hover:bg-brand-secondary-hover shadow-sm focus-visible:ring-teal-700/30",
  outline:
    "border border-brand-border bg-brand-surface text-brand-text hover:border-brand-primary hover:text-brand-primary",
  soft:
    "bg-brand-accent text-brand-accent-text hover:bg-emerald-200",
  danger:
    "bg-red-700 text-white hover:bg-red-800 shadow-sm",
  ghost:
    "text-brand-muted hover:text-brand-text hover:bg-slate-100",
};

const SIZE_STYLES = {
  sm: "px-3.5 py-2 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3.5 text-base rounded-xl",
};

const UIButton = ({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-150 focus:outline-none focus-visible:ring-2 disabled:opacity-60 disabled:cursor-not-allowed ${VARIANT_STYLES[variant]} ${SIZE_STYLES[size]} ${className}`}
      {...props}
    >
      {loading && (
        <span
          className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
};

export default UIButton;
