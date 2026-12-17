import React from "react";

export const FormField = ({ label, id, required, helper, children }) => (
  <div className="space-y-1.5">
    {label && (
      <label
        htmlFor={id}
        className="block text-sm font-medium text-brand-text"
      >
        {label}
        {required && <span className="text-red-600 ml-0.5">*</span>}
      </label>
    )}
    {children}
    {helper && <p className="text-xs text-brand-muted">{helper}</p>}
  </div>
);

export const Input = ({ className = "", ...props }) => (
  <input className={`sahayak-input ${className}`} {...props} />
);

export const Textarea = ({ className = "", rows = 4, ...props }) => (
  <textarea
    rows={rows}
    className={`sahayak-input resize-y ${className}`}
    {...props}
  />
);

export const Select = ({ className = "", children, ...props }) => (
  <select className={`sahayak-input ${className}`} {...props}>
    {children}
  </select>
);
