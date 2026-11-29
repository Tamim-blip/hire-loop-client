/**
 * Shared user types and helpers used by the admin user-management views.
 * Keeping normalization here keeps the page and table components focused on UI.
 */

import { format } from "date-fns";

export const USER_ROLES = ["seeker", "recruiter", "admin"] as const;

export type UserRole = (typeof USER_ROLES)[number];

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  seeker: "Seeker",
  recruiter: "Recruiter",
  admin: "Admin",
};

/** The user fields the admin UI relies on, as returned by better-auth. */
export type UserRecord = {
  _id: string;
  name: string;
  email: string;
  image?: string | null;
  role?: string | null;
  banned?: boolean | null;
  createdAt?: Date | string | null;
};

/** A user prepared for rendering in the admin user-management views. */
export type ManagedUser = {
  _id: string;
  name: string;
  email: string;
  image: string | null;
  role: UserRole;
  suspended: boolean;
  joinedAt: Date | null;
};

export type UserStats = {
  active: number;
  recruiters: number;
  suspended: number;
  newSignups: number;
};

/** Builds up to two uppercase initials from a user's name. */
export function getInitials(name?: string | null): string {
  return (
    name
      ?.split(" ")
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "U"
  );
}

const DAY_IN_MS = 24 * 60 * 60 * 1000;

/** Converts a stored role into one of the roles supported by the UI. */
export function normalizeUserRole(role?: string | null): UserRole {
  const normalized = role?.trim().toLowerCase();

  return (
    USER_ROLES.find((userRole) => userRole === normalized) ?? "seeker"
  );
}

function toDate(value?: Date | string | null): Date | null {
  if (!value) return null;

  const date = value instanceof Date ? value : new Date(value);

  return Number.isNaN(date.getTime()) ? null : date;
}

/** Maps a better-auth user into the shape used by the admin UI. */
export function normalizeUser(user: UserRecord): ManagedUser {
  return {
    _id: user._id,
    name: user.name?.trim() || "Unnamed user",
    email: user.email,
    image: user.image ?? null,
    role: normalizeUserRole(user.role),
    suspended: Boolean(user.banned),
    joinedAt: toDate(user.createdAt),
  };
}

/** Formats a user's join date consistently across the table and cards. */
export function formatJoinedAt(joinedAt: Date | null): string {
  return joinedAt ? format(joinedAt, "MMM dd, yyyy") : "Unknown";
}

/** Derives the headline numbers shown above the user table. */
export function getUserStats(
  users: ManagedUser[],
  now = new Date(),
): UserStats {
  const newSignupThreshold = now.getTime() - DAY_IN_MS;

  return users.reduce<UserStats>(
    (stats, user) => {
      if (user.suspended) {
        stats.suspended += 1;
      } else {
        stats.active += 1;
      }

      if (user.role === "recruiter") {
        stats.recruiters += 1;
      }

      if (
        user.joinedAt &&
        user.joinedAt.getTime() >= newSignupThreshold
      ) {
        stats.newSignups += 1;
      }

      return stats;
    },
    { active: 0, recruiters: 0, suspended: 0, newSignups: 0 },
  );
}
