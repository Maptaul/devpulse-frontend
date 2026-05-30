import { Badge } from "@/components/ui/Badge";
import { IssueStatus } from "@/types";

type Props = { status: IssueStatus };

const config: Record<
  IssueStatus,
  { label: string; variant: "success" | "warning" | "info" | "outline" }
> = {
  open: { label: "open", variant: "outline" },
  in_progress: { label: "in progress", variant: "warning" },
  resolved: { label: "resolved", variant: "success" },
};

export function IssueStatusBadge({ status }: Props) {
  const { label, variant } = config[status];
  return <Badge variant={variant}>{label}</Badge>;
}
