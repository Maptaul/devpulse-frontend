import { cn } from "@/lib/utils";

/**
 * The DevPulse live-activity dot. Used in the top nav and dashboard activity feed.
 * Renders a solid dot with an outward pulse animation.
 */
export function PulseDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-block size-2 rounded-full bg-pulse", className)}>
      <span
        className="absolute inset-0 rounded-full bg-pulse"
        style={{ animation: "pulse-dot 1400ms ease-in-out infinite" }}
      />
    </span>
  );
}
