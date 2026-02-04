import { prisma } from "@/lib/prisma";
import { getSessionToken, verifySession } from "@/lib/auth";

export async function getCurrentUser() {
  const token = getSessionToken();
  if (!token) return null;
  try {
    const payload = verifySession(token);
    return prisma.user.findUnique({ where: { id: payload.userId } });
  } catch (error) {
    return null;
  }
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthorized");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "ADMIN") throw new Error("Forbidden");
  return user;
}
