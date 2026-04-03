"use client";

import {
  type InputHTMLAttributes,
  type TextareaHTMLAttributes,
  type SelectHTMLAttributes,
  type ReactNode,
  forwardRef,
} from "react";

/* ── Shared wrapper ─────────────────────────────────── */

interface FieldWrapperProps {
  label?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}

function FieldWrapper({ label, error, children, className = "" }: FieldWrapperProps) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-secondary-700 mb-1.5">
          {label}
        </label>
      )}
      {children}
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  );
}

const baseInput =
  "w-full rounded-lg border border-secondary-300 bg-white px-3 py-2 text-sm text-secondary-800 placeholder:text-secondary-400 transition-colors duration-150 hover:border-secondary-400 focus:border-primary-600 focus:ring-1 focus:ring-primary-600 disabled:opacity-50 disabled:bg-secondary-50";

/* ── TextInput ──────────────────────────────────────── */

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <FieldWrapper label={label} error={error} className={className}>
        <input
          ref={ref}
          className={`${baseInput} ${error ? "border-error focus:border-error focus:ring-error" : ""}`}
          {...props}
        />
      </FieldWrapper>
    );
  }
);
TextInput.displayName = "TextInput";

/* ── Textarea ───────────────────────────────────────── */

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, className = "", ...props }, ref) => {
    return (
      <FieldWrapper label={label} error={error} className={className}>
        <textarea
          ref={ref}
          className={`${baseInput} min-h-[80px] ${error ? "border-error focus:border-error focus:ring-error" : ""}`}
          {...props}
        />
      </FieldWrapper>
    );
  }
);
Textarea.displayName = "Textarea";

/* ── Select ─────────────────────────────────────────── */

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, options, placeholder, className = "", ...props }, ref) => {
    return (
      <FieldWrapper label={label} error={error} className={className}>
        <select
          ref={ref}
          className={`${baseInput} ${error ? "border-error focus:border-error focus:ring-error" : ""}`}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </FieldWrapper>
    );
  }
);
Select.displayName = "Select";
