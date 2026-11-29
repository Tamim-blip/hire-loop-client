import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { getUsers } from "@/lib/api/users";
import { normalizeUser, type ManagedUser } from "@/lib/user";
import { UserStats } from "./_components/user-stats";
import { UsersList } from "./_components/users-list";
import { UsersPageHeader } from "./_components/users-page-header";

function UsersLoading() {
  return (
    <>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <Skeleton
            key={index}
            className="h-[134px] rounded-xl"
          />
        ))}
      </div>

      <Skeleton className="mt-6 h-[320px] w-full rounded-xl" />
    </>
  );
}

async function UsersContent() {
  const response = await getUsers();

  const list = Array.isArray(response) ? response : (response.users ?? []);
  const users: ManagedUser[] = list.map(normalizeUser);

  return (
    <>
      <UserStats users={users} />

      <UsersList users={users} />
    </>
  );
}

export default function UsersPage() {
  return (
    <div className="mx-auto w-full max-w-7xl min-w-0 px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
      <UsersPageHeader />

      <Suspense fallback={<UsersLoading />}>
        <UsersContent />
      </Suspense>
    </div>
  );
}
