import { formatJoinedAt, type ManagedUser } from "@/lib/user";
import { cn } from "@/lib/utils";
import { UserAvatar } from "./user-avatar";
import { UserRoleBadge } from "./user-role-badge";
import { UserRowActions } from "./user-row-actions";
import { UserStatusBadge } from "./user-status-badge";

type UserCardProps = {
  user: ManagedUser;
};

export function UserCard({ user }: UserCardProps) {
  return (
    <article className="min-w-0 rounded-xl border border-border bg-card p-4">
      <div className="flex min-w-0 items-start gap-3">
        <div
          className={cn(
            "flex min-w-0 flex-1 items-start gap-3",
            user.suspended && "opacity-60",
          )}
        >
          <UserAvatar name={user.name} image={user.image} />

          <div className="min-w-0">
            <p className="break-words font-semibold">{user.name}</p>

            <p className="break-words text-sm text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>

        <UserStatusBadge suspended={user.suspended} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border pt-3 text-sm">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Role</p>

          <div className="mt-1">
            <UserRoleBadge role={user.role} />
          </div>
        </div>

        <div className="min-w-0">
          <p className="text-xs text-muted-foreground">Join Date</p>

          <p className="mt-1">{formatJoinedAt(user.joinedAt)}</p>
        </div>
      </div>

      <div className="mt-3 border-t border-border pt-3">
        <UserRowActions user={user} className="justify-start" />
      </div>
    </article>
  );
}
