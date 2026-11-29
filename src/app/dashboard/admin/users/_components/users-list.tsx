import type { ManagedUser } from "@/lib/user";
import { UserCard } from "./user-card";
import { UsersEmptyState } from "./users-empty-state";
import { UsersTable } from "./users-table";

type UsersListProps = {
  users: ManagedUser[];
};

export function UsersList({ users }: UsersListProps) {
  if (users.length === 0) {
    return <UsersEmptyState />;
  }

  return (
    <>
      <UsersTable users={users} />

      <div className="mt-6 grid min-w-0 grid-cols-1 gap-3 sm:gap-4 lg:hidden">
        {users.map((user) => (
          <UserCard key={user._id} user={user} />
        ))}
      </div>
    </>
  );
}
