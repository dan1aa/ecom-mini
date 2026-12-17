import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

export function Input({ label, error, id, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-neutral-700">
          {label}
        </label>
      )}

      <input
        id={id}
        className={cn(
          "h-10 w-full rounded-md border border-neutral-300 px-3 text-sm outline-none focus:border-neutral-900",
          error && "border-red-500",
          className
        )}
        {...props}
      />

      {error && <span className="text-xs text-red-600">{error}</span>}
    </div>
  );
}
