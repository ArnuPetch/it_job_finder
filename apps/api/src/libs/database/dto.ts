import { createInsertSchema, createUpdateSchema } from "drizzle-typebox";
import { dbTable } from ".";

export const _insertProfileDTO = createInsertSchema(dbTable.profile);
export const _updateProfileDTO = createUpdateSchema(dbTable.profile);

export const _updateCompanyDTO = createUpdateSchema(dbTable.company);
