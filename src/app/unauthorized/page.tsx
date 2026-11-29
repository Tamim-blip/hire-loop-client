import type { Metadata } from "next";
import Link from "next/link";
import { ShieldX } from "lucide-react";

import { StatusShell } from "@/components/layout/status-shell";

export const metadata: Metadata = {
  title: "Access denied — HireLoop",
  description: "You don't have permission to view this page.",
};

const primaryLinkClassName =
  "inline-flex h-11 items-center justify-center rounded-xl bg-[#5c53fe] px-5 text-sm font-medium text-white shadow-[0_12px_30px_-14px_#5c53fe] transition-colors hover:bg-[#6f67ff] focus-visible:ring-2 focus-visible:ring-[#5c53fe]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#010103] focus-visible:outline-none";

const secondaryLinkClassName =
  "inline-flex h-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 px-5 text-sm font-medium text-white/80 transition-colors hover:border-white/20 hover:bg-white/10 hover:text-white focus-visible:ring-2 focus-visible:ring-white/20 focus-visible:outline-none";

export default function Unauthorized() {
  return (
    <StatusShell>
      <div className="relative w-full max-w-md">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -top-14 text-center text-[112px] leading-none font-bold tracking-tighter text-white/[0.04] select-none"
        >
          401
        </div>

        <div className="relative rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center shadow-2xl backdrop-blur sm:p-8">
          <div className="mx-auto flex size-14 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/10 text-rose-300">
            <ShieldX className="size-7" aria-hidden="true" />
          </div>

          <span className="mt-5 inline-flex items-center rounded-full border border-rose-400/20 bg-rose-500/10 px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-rose-300 uppercase">
            Error 401
          </span>

          <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            Access denied
          </h1>

          <p className="mt-2 text-sm leading-6 text-white/55">
            You don&apos;t have permission to view this page. If you think this
            is a mistake, sign in with an account that has access.
          </p>

          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Link href="/" className={primaryLinkClassName}>
              Back to home
            </Link>
            <Link href="/sign-in" className={secondaryLinkClassName}>
              Sign in
            </Link>
          </div>
        </div>
      </div>
    </StatusShell>
  );
}
