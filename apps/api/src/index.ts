import { Elysia } from "elysia";
import cors from "@elysiajs/cors";
import { authPlugin } from "./libs/auth/plugin";
import { accountRoute } from "./modules/account/route";
import { auth } from "./libs/auth";
import { profileRoute } from "./modules/profile/route";

const app = new Elysia({ prefix: "/api/v1" })
  .use(cors({ origin: "http://localhost:3000", credentials: true }))
  .mount(auth.handler)
  .use(authPlugin)
  .use(accountRoute)
  .use(profileRoute)
  .get("/", () => "OK")
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export type API = typeof app;
export const Auth = auth;
