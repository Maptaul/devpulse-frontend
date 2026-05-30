import { Badge } from "@/components/ui/Badge";
import { IssueType } from "@/types";
import { Bug, Lightbulb } from "lucide-react";

type Props = { type: IssueType };

export function IssueTypeBadge({ type }: Props) {
  if (type === "bug") {
    return (
      <Badge variant="danger">
        <Bug className="mr-1 h-3 w-3" />
        bug
      </Badge>
    );
  }
  return (
    <Badge variant="info">
      <Lightbulb className="mr-1 h-3 w-3" />
      feature
    </Badge>
  );
}
