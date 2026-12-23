import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { betterAuth } from "better-auth";
import { db } from "../database";
import * as schema from "../database/schema";

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: { enabled: true },
  trustedOrigins: ["http://localhost:3000"],
  user: {
    additionalFields: {
      role: {
        type: ["seeker", "company", "admin"],
        required: false,
      },
    },
  },
});

export type Role = "seeker" | "company" | "admin";

export type User = typeof auth.$Infer.Session.user;
