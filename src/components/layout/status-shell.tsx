import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Full-screen frame for status pages (404, 401, loading).
 * Mirrors the auth/payment stage: dark background, purple glows, centered logo.
 */
export function StatusShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative isolate flex min-h-svh flex-col items-center overflow-hidden bg-[#010103] px-4 py-10 text-white sm:px-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-[#5c53fe]/20 to-transparent" />
        <div className="absolute top-1/3 left-1/2 size-[480px] -translate-x-1/2 rounded-full bg-[#5c53fe]/15 blur-[130px] sm:size-[560px]" />
        <div className="absolute bottom-[-180px] left-1/2 size-[520px] -translate-x-1/2 rounded-full bg-[#5c53fe]/10 blur-[120px]" />
      </div>

      <Link
        href="/"
        className="relative z-10 inline-flex items-center"
        aria-label="HireLoop home"
      >
        <Image
          src="/images/logo.png"
          alt="HireLoop"
          width={154}
          height={44}
          priority
          className="h-8 w-auto"
        />
      </Link>

      <main className="relative z-10 flex w-full flex-1 items-center justify-center py-10">
        {children}
      </main>
    </div>
  );
}
