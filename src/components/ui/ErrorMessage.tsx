import { cn } from "@/lib/utils/cn";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "./Button";

type Props = {
  message?: string;
  onRetry?: () => void;
  className?: string;
};

export function ErrorMessage({
  message = "Something went wrong. Please try again.",
  onRetry,
  className,
}: Props) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 px-6 py-12 text-center",
        className,
      )}
    >
      <AlertCircle className="mb-3 h-10 w-10 text-red-400" />
      <p className="mb-4 text-sm font-medium text-red-700">{message}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          <RefreshCw className="h-4 w-4" />
          Try again
        </Button>
      )}
    </div>
  );
}

export function InlineError({ message }: { message: string }) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5">
      <AlertCircle className="h-4 w-4 flex-shrink-0 text-red-500" />
      <p className="text-sm text-red-700">{message}</p>
    </div>
  );
}
