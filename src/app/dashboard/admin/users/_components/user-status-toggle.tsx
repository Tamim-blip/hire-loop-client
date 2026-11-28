"use client";

import { Button } from "@/components/ui/button";
import type { ManagedUser } from "@/lib/user";
import { cn } from "@/lib/utils";

type UserStatusToggleProps = {
  user: ManagedUser;
};

export function UserStatusToggle({ user }: UserStatusToggleProps) {
  function handleStatusToggle() {
    // TODO: Call the suspend/activate action, then refresh the user list.
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      onClick={handleStatusToggle}
      aria-label={
        user.suspended
          ? `Activate ${user.name}`
          : `Suspend ${user.name}`
      }
      className={cn(
        user.suspended
          ? "text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 dark:hover:text-emerald-300"
          : "text-red-600 hover:text-red-500 dark:text-red-400 dark:hover:text-red-300",
      )}
    >
      {user.suspended ? "Activate" : "Suspend"}
    </Button>
  );
}
