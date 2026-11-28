import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type UserStatusBadgeProps = {
  suspended: boolean;
};

export function UserStatusBadge({ suspended }: UserStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={cn(
        "gap-1.5 font-normal",
        suspended
          ? "border-red-500/20 bg-red-500/10 text-red-600 dark:text-red-400"
          : "border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          suspended ? "bg-red-500" : "bg-emerald-500",
        )}
      />

      {suspended ? "Suspended" : "Active"}
    </Badge>
  );
}
