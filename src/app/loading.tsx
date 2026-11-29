import { StatusShell } from "@/components/layout/status-shell";
import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <StatusShell>
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-center gap-4 text-center"
      >
        <div className="flex size-14 items-center justify-center rounded-2xl border border-[#5c53fe]/30 bg-[#5c53fe]/10 text-[#a79dff]">
          <Spinner className="size-6" />
        </div>

        <div>
          <p className="text-sm font-medium text-white">Loading HireLoop…</p>
          <p className="mt-1 text-xs text-white/45">
            Getting things ready for you.
          </p>
        </div>

        <div className="mt-2 flex w-56 flex-col gap-2" aria-hidden="true">
          <div className="h-2 w-full animate-pulse rounded-full bg-white/10" />
          <div className="h-2 w-2/3 animate-pulse rounded-full bg-white/10" />
        </div>
      </div>
    </StatusShell>
  );
}
