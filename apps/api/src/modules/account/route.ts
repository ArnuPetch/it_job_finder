import { Elysia } from "elysia";
import { authPlugin } from "../../libs/auth/plugin";

export const accountRoute = new Elysia({ prefix: "/accounts" })
  .use(authPlugin)
  .get("/me", ({ user }) => user, { auth: true });
