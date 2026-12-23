import { treaty } from "@elysia/eden";
import type { API } from "api";

export const createApiClient = () =>
  treaty<API>("localhost:3001", {
    fetch: { credentials: "include" },
  });
