import { cn } from "@/lib/utils/cn";
import { forwardRef, TextareaHTMLAttributes } from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
  hint?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, Props>(
  ({ label, error, hint, className, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-[var(--fg-2)]"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          rows={4}
          className={cn(
            "w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2.5 text-sm text-[var(--fg-1)]",
            "placeholder:text-[var(--fg-4)]",
            "focus:border-[var(--pulse)] focus:outline-none focus:ring-2 focus:ring-[rgba(255,90,31,.2)]",
            "disabled:cursor-not-allowed disabled:bg-[var(--bg-elev-0)] disabled:text-[var(--fg-4)]",
            "resize-y",
            error &&
              "border-red-400 focus:border-red-400 focus:ring-red-400/20",
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
        {hint && !error && <p className="text-xs text-[var(--fg-3)]">{hint}</p>}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
