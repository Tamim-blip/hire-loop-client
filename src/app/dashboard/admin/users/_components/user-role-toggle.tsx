"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeftRight, Check, ChevronDown } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { updateUserRole } from "@/lib/action/user";
import { toastError, toastSuccess } from "@/lib/toast";
import {
  USER_ROLE_LABELS,
  USER_ROLES,
  type ManagedUser,
  type UserRole,
} from "@/lib/user";

type UserRoleToggleProps = {
  user: ManagedUser;
};

export function UserRoleToggle({ user }: UserRoleToggleProps) {
  const router = useRouter();
  const [isUpdating, setIsUpdating] = useState(false);

  async function handleRoleChange(role: UserRole) {
    if (role === user.role || isUpdating) return;

    setIsUpdating(true);

    try {
      await updateUserRole(user._id, role);

      toastSuccess(
        "Role updated",
        `${user.name} is now a ${USER_ROLE_LABELS[role]}.`,
      );

      router.refresh();
    } catch (error) {
      toastError(
        "Failed to update role",
        error instanceof Error ? error.message : "Please try again.",
      );
    } finally {
      setIsUpdating(false);
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={isUpdating}
            aria-label={`Change role for ${user.name}`}
            className="text-muted-foreground hover:text-foreground"
          >
            <ArrowLeftRight className="size-3.5" />
            Change Role
            <ChevronDown className="size-3" />
          </Button>
        }
      />

      <DropdownMenuContent align="end" className="w-44">
        <DropdownMenuGroup>
          <DropdownMenuLabel>Set role</DropdownMenuLabel>

          <DropdownMenuSeparator />

          {USER_ROLES.map((role) => (
            <DropdownMenuItem
              key={role}
              disabled={isUpdating}
              onClick={() => handleRoleChange(role)}
              className="gap-2"
            >
              <span className="flex-1">{USER_ROLE_LABELS[role]}</span>

              {role === user.role ? <Check className="size-4" /> : null}
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
