import { eq } from "drizzle-orm";
import { User } from "../../libs/auth";
import { db } from "../../libs/database";
import {
  company as companyTable,
  profile as profileTable,
} from "../../libs/database/schema";

export async function getUserData(user: User) {
  if (user.role === "seeker") {
    const profile = await db.query.profile.findFirst({
      where: eq(profileTable.userId, user.id),
    });
    return { ...user, profile };
  }
  if (user.role === "company") {
    const company = await db.query.company.findFirst({
      where: eq(companyTable.userId, user.id),
    });
    return { ...user, company };
  }
  return user;
}
