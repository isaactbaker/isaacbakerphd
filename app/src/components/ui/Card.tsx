"use client";

import { type ReactNode, type HTMLAttributes } from "react";

type CardPadding = "none" | "sm" | "md" | "lg";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  header?: ReactNode;
  footer?: ReactNode;
  padding?: CardPadding;
  children: ReactNode;
}

const paddingClasses: Record<CardPadding, string> = {
  none: "",
  sm: "p-3",
  md: "p-5",
  lg: "p-8",
};

export function Card({
  header,
  footer,
  padding = "md",
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-xl border border-secondary-200
        shadow-sm
        ${className}
      `}
      {...props}
    >
      {header && (
        <div className="px-5 py-4 border-b border-secondary-200 font-medium text-secondary-800">
          {header}
        </div>
      )}
      <div className={paddingClasses[padding]}>{children}</div>
      {footer && (
        <div className="px-5 py-4 border-t border-secondary-200 bg-secondary-50 rounded-b-xl">
          {footer}
        </div>
      )}
    </div>
  );
}
