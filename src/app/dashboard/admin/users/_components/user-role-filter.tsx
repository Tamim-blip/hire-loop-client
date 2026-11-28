"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { USER_ROLE_LABELS, USER_ROLES, type UserRole } from "@/lib/user";

type RoleFilterValue = "all" | UserRole;

const ROLE_FILTER_OPTIONS: Array<{
  value: RoleFilterValue;
  label: string;
}> = [
  { value: "all", label: "All Roles" },
  ...USER_ROLES.map((role) => ({
    value: role,
    label: USER_ROLE_LABELS[role],
  })),
];

export function UserRoleFilter() {
  return (
    <Select<RoleFilterValue> defaultValue="all" items={ROLE_FILTER_OPTIONS}>
      <SelectTrigger
        aria-label="Filter users by role"
        className="h-9 w-full sm:w-[130px]"
      >
        <SelectValue />
      </SelectTrigger>

      <SelectContent>
        {ROLE_FILTER_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
