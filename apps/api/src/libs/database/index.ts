import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema";

export const db = drizzle(process.env.DATABASE_URL!, { schema });

export const dbTable = {
  ...schema,
} as const;

export type DBTable = typeof dbTable;
