"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";

type BackLinkProps = {
  /** Where to go when there is no previous page to return to. */
  href?: string;
  label?: string;
  className?: string;
  /** Use browser history first; falls back to `href` when there is none. */
  useHistory?: boolean;
};

export function BackLink({
  href = "/",
  label = "Back",
  className,
  useHistory = true,
}: BackLinkProps) {
  const router = useRouter();

  return (
    <Link
      href={href}
      onClick={(event) => {
        if (!useHistory || window.history.length <= 1) return;
        event.preventDefault();
        router.back();
      }}
      className={cn(
        "inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground",
        className,
      )}
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      {label}
    </Link>
  );
}
