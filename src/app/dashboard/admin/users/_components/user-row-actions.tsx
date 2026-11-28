import type { ManagedUser } from "@/lib/user";
import { cn } from "@/lib/utils";
import { UserRoleToggle } from "./user-role-toggle";
import { UserStatusToggle } from "./user-status-toggle";

type UserRowActionsProps = {
  user: ManagedUser;
  className?: string;
};

export function UserRowActions({ user, className }: UserRowActionsProps) {
  return (
    <div
      className={cn(
        "flex min-w-0 items-center justify-end gap-1",
        className,
      )}
    >
      <UserRoleToggle user={user} />

      <UserStatusToggle user={user} />
    </div>
  );
}
