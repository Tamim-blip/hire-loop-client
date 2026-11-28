import type { LucideIcon } from "lucide-react";
import {
  BriefcaseBusiness,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  USER_ROLE_LABELS,
  type UserRole,
} from "@/lib/user";
import { cn } from "@/lib/utils";

type UserRoleBadgeProps = {
  role: UserRole;
};

const ROLE_STYLES: Record<
  UserRole,
  { className: string; icon: LucideIcon }
> = {
  seeker: {
    className: "border-border bg-muted text-muted-foreground",
    icon: UserRound,
  },
  recruiter: {
    className:
      "border-violet-500/20 bg-violet-500/10 text-violet-600 dark:text-violet-300",
    icon: BriefcaseBusiness,
  },
  admin: {
    className:
      "border-amber-500/20 bg-amber-500/10 text-amber-600 dark:text-amber-300",
    icon: ShieldCheck,
  },
};

export function UserRoleBadge({ role }: UserRoleBadgeProps) {
  const { className, icon: Icon } = ROLE_STYLES[role];

  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 font-normal", className)}
    >
      <Icon className="size-3" />
      {USER_ROLE_LABELS[role]}
    </Badge>
  );
}
