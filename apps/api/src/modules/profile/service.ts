import { eq } from "drizzle-orm";
import { db } from "../../libs/database";
import {
  profile as profileTable,
  user as userTable,
} from "../../libs/database/schema";
import { NormalResponse } from "../response";
import { User } from "../../libs/auth";

type Profile = typeof profileTable.$inferSelect;

export async function getProfileById(
  id: string,
): Promise<NormalResponse<{ profile: Profile | null }>> {
  try {
    const profile = await db.query.profile.findFirst({
      where: eq(profileTable.userId, id),
    });
    if (!profile) {
      return { data: { profile: null }, message: "not found", status: 404 };
    }
    return { data: { profile }, message: "found", status: 200 };
  } catch (error) {
    console.log(error);
    return { data: { profile: null }, message: "server error", status: 500 };
  }
}

export async function createProfile(
  user: User,
  body: any,
): Promise<NormalResponse<null>> {
  if (user.role) {
    return { data: null, message: "user already has role", status: 400 };
  }
  try {
    await db.transaction(async (tx) => {
      await tx.insert(profileTable).values({ userId: user.id, ...body });
      const updated = await tx
        .update(userTable)
        .set({ role: "seeker" })
        .where(eq(userTable.id, user.id))
        .returning();
      if (updated.length === 0) throw new Error("user not found");
    });
    return { data: null, message: "created", status: 201 };
  } catch (error) {
    console.error(error);
    return { data: null, message: "create failed", status: 500 };
  }
}

export async function updateProfile(
  user: User,
  body: any,
): Promise<NormalResponse<{ profile: Profile | null }>> {
  if (user.role !== "seeker") {
    return {
      data: { profile: null },
      message: "user is not seeker",
      status: 400,
    };
  }
  try {
    var updatedProfiles: Profile[] = [];
    await db.transaction(async (tx) => {
      updatedProfiles = await db
        .update(profileTable)
        .set(body)
        .where(eq(profileTable.userId, user.id))
        .returning();
      if (updateProfile.length > 1)
        throw new Error("affect more than one profile");
      if (updateProfile.length === 0) {
        return {
          data: { profile: null },
          message: "missing user's profile",
          status: 404,
        };
      }
    });
    return {
      data: { profile: updatedProfiles[0] },
      message: "updated",
      status: 200,
    };
  } catch (error) {
    console.log(error);
    return { data: { profile: null }, message: "server error", status: 500 };
  }
}
