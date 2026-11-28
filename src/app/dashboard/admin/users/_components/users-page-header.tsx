import { Download, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserRoleFilter } from "./user-role-filter";

export function UsersPageHeader() {
  return (
    <header className="flex min-w-0 flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
      <div className="min-w-0">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          User Management
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
          Review, filter, and manage platform access for all users.
        </p>
      </div>

      <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
        <div className="relative min-w-0 flex-1 sm:w-64 sm:flex-none lg:w-80">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />

          <Input
            type="search"
            aria-label="Search users by email"
            placeholder="Search by email..."
            className="h-9 pl-9"
          />
        </div>

        <UserRoleFilter />

        <Button
          type="button"
          variant="secondary"
          className="h-9 w-full shrink-0 bg-zinc-100 text-zinc-900 hover:bg-white sm:w-auto"
        >
          <Download className="size-4" />
          Export List
        </Button>
      </div>
    </header>
  );
}
