import { getUserStats, type ManagedUser } from "@/lib/user";
import { cn } from "@/lib/utils";

type UserStatsProps = {
  users: ManagedUser[];
};

type StatTone = "positive" | "warning" | "muted";

const TONE_STYLES: Record<StatTone, string> = {
  positive: "text-emerald-600 dark:text-emerald-400",
  warning: "text-amber-600 dark:text-amber-400",
  muted: "text-muted-foreground",
};

export function UserStats({ users }: UserStatsProps) {
  const stats = getUserStats(users);
  const total = users.length;

  return (
    <section
      aria-label="User statistics"
      className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
    >
      <UserStatCard
        label="Total Active Users"
        value={stats.active}
        hint={`${formatShare(stats.active, total)} of total`}
        tone="positive"
      />

      <UserStatCard
        label="Recruiter Growth"
        value={stats.recruiters}
        hint={`${formatShare(stats.recruiters, total)} of total`}
        tone="positive"
      />

      <UserStatCard
        label="Suspended Accounts"
        value={stats.suspended}
        hint={`${formatShare(stats.suspended, total)} of total`}
        tone="muted"
      />

      <UserStatCard
        label="New Signups (24h)"
        value={stats.newSignups}
        hint={stats.newSignups === 0 ? "No new signups" : "Recent activity"}
        tone="warning"
      />
    </section>
  );
}

function UserStatCard({
  label,
  value,
  hint,
  tone,
}: {
  label: string;
  value: number;
  hint: string;
  tone: StatTone;
}) {
  return (
    <article className="min-w-0 rounded-xl border border-border bg-card p-4 sm:p-5">
      <p className="truncate text-xs text-muted-foreground sm:text-sm">
        {label}
      </p>

      <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
        {value.toLocaleString("en-US")}
      </p>

      <p className={cn("mt-2 text-xs sm:text-sm", TONE_STYLES[tone])}>
        {hint}
      </p>
    </article>
  );
}

function formatShare(value: number, total: number) {
  if (total === 0) return "0%";

  return `${Math.round((value / total) * 100)}%`;
}
