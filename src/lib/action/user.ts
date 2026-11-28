'use server'

import { revalidatePath } from "next/cache";
import type { UserRole } from "../job";
import { protectedMutation } from "../core/server";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

export const updateUserRole = async (
  userId: string,
  role: UserRole
) => {

  const api = `${BASE_URL}/user/${userId}/role`
  const res = await protectedMutation(api, "PATCH", {role})
  

  if (!res.ok) {
    throw new Error("Failed to update user role");
  }

  revalidatePath("/dashboard/admin/users");

  return res.json();
};
