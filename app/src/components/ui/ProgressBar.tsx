"use client";

import { type HTMLAttributes } from "react";

interface ProgressBarProps extends HTMLAttributes<HTMLDivElement> {
  value: number; // 0-100
  label?: string;
  showPercentage?: boolean;
  color?: "primary" | "accent" | "success" | "warning" | "error";
}

const colorClasses: Record<string, string> = {
  primary: "bg-primary-600",
  accent: "bg-accent-500",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
};

export function ProgressBar({
  value,
  label,
  showPercentage = true,
  color = "primary",
  className = "",
  ...props
}: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={className} {...props}>
      {(label || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && (
            <span className="text-sm font-medium text-secondary-700">
              {label}
            </span>
          )}
          {showPercentage && (
            <span className="text-sm text-secondary-500">{Math.round(clamped)}%</span>
          )}
        </div>
      )}
      <div className="h-2.5 bg-secondary-200 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${colorClasses[color]}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
    </div>
  );
}
