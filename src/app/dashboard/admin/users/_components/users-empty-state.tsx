import { Users } from "lucide-react";

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

export function UsersEmptyState() {
  return (
    <Empty className="mt-6 border border-dashed border-border bg-card py-14">
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <Users />
        </EmptyMedia>

        <EmptyTitle>No users found</EmptyTitle>

        <EmptyDescription>
          Users will appear here after they create an account.
        </EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
