import { createAuthClient } from "better-auth/client";
import { inferAdditionalFields } from "better-auth/client/plugins";
import type { Auth } from "api";

export const authClient = createAuthClient({
  baseURL: "http://localhost:3001",
  basePath: "/api/v1/auth",
  plugins: [inferAdditionalFields<typeof Auth>()],
});
