import { cn } from "@/lib/utils/cn";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  );
}

function IssueCardSkeleton() {
  return (
    <div className="rounded-xl border border-(--border) bg-(--surface) p-5 shadow-(--shadow-1)">
      <Skeleton className="mb-3 h-5 w-32" />
      <Skeleton className="mb-2 h-4 w-4/5" />
      <Skeleton className="mb-4 h-4 w-2/3" />
      <div className="flex gap-2">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-24" />
      </div>
    </div>
  );
}

function UserCardSkeleton() {
  return (
    <div className="rounded-xl border border-(--border) bg-(--surface) p-5 shadow-(--shadow-1)">
      <div className="flex items-center gap-3">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="flex-1">
          <Skeleton className="mb-2 h-4 w-28" />
          <Skeleton className="h-3 w-44" />
        </div>
      </div>
      <Skeleton className="mt-4 h-3 w-32" />
    </div>
  );
}

export { Skeleton, IssueCardSkeleton, UserCardSkeleton };