import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatJoinedAt, type ManagedUser } from "@/lib/user";
import { cn } from "@/lib/utils";
import { UserAvatar } from "./user-avatar";
import { UserRoleBadge } from "./user-role-badge";
import { UserRowActions } from "./user-row-actions";
import { UserStatusBadge } from "./user-status-badge";

type UsersTableProps = {
  users: ManagedUser[];
};

export function UsersTable({ users }: UsersTableProps) {
  return (
    <div className="mt-6 hidden min-w-0 overflow-x-auto rounded-xl border border-border bg-card lg:block">
      <Table className="min-w-[980px]" aria-label="Platform users">
        <TableHeader>
          <TableRow className="bg-muted/40 hover:bg-muted/40">
            <TableHead className="pl-4 text-xs tracking-wider uppercase">
              User Name
            </TableHead>

            <TableHead className="text-xs tracking-wider uppercase">
              Email Address
            </TableHead>

            <TableHead className="text-xs tracking-wider uppercase">
              Role
            </TableHead>

            <TableHead className="text-xs tracking-wider uppercase">
              Join Date
            </TableHead>

            <TableHead className="text-xs tracking-wider uppercase">
              Status
            </TableHead>

            <TableHead className="pr-4 text-right text-xs tracking-wider uppercase">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user._id}>
              <TableCell className="py-3 pl-4">
                <div
                  className={cn(
                    "flex min-w-0 items-center gap-3",
                    user.suspended && "opacity-60",
                  )}
                >
                  <UserAvatar name={user.name} image={user.image} />

                  <span className="max-w-[220px] truncate font-medium">
                    {user.name}
                  </span>
                </div>
              </TableCell>

              <TableCell
                className={cn(
                  "max-w-[260px] truncate py-3 text-muted-foreground",
                  user.suspended && "opacity-60",
                )}
              >
                {user.email}
              </TableCell>

              <TableCell className="py-3">
                <div className={cn(user.suspended && "opacity-60")}>
                  <UserRoleBadge role={user.role} />
                </div>
              </TableCell>

              <TableCell
                className={cn(
                  "py-3 text-muted-foreground",
                  user.suspended && "opacity-60",
                )}
              >
                {formatJoinedAt(user.joinedAt)}
              </TableCell>

              <TableCell className="py-3">
                <UserStatusBadge suspended={user.suspended} />
              </TableCell>

              <TableCell className="py-3 pr-4">
                <UserRowActions user={user} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
