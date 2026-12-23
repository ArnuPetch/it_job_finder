import { text } from "drizzle-orm/pg-core";
import { pgTable } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";
import { date } from "drizzle-orm/pg-core";
import { timestamp } from "drizzle-orm/pg-core";

export * from "./auth-schema";

const dates = {
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at")
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
};

export const profile = pgTable("profile", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),

  contacts: text("contacts").array(),
  birthDate: date("birth_date"),
  address: text("address"),
  aboutMe: text("about_me"),

  ...dates,
});

export const company = pgTable("company", {
  userId: text("user_id")
    .primaryKey()
    .references(() => user.id, { onDelete: "cascade" }),

  name: text("name").notNull().unique(),
  logo: text("logo"),
  address: text("address"),

  ...dates,
});
