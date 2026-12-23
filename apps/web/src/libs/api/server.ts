import { treaty } from "@elysia/eden";
import type { API } from "api";
import { headers } from "next/headers";

export const createApiClient = async () =>
  treaty<API>("localhost:3001", { headers: await headers() });
