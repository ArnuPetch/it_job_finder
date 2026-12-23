import { Elysia } from "elysia";
import cors from "@elysiajs/cors";
import { authPlugin } from "./libs/auth/plugin";
import { accountRoute } from "./modules/account/route";

const app = new Elysia()
  .use(cors({ origin: "http://localhost:3000", credentials: true }))
  .use(authPlugin)
  .use(accountRoute)
  .get("/", () => "OK")
  .listen(3001);

console.log(
  `🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
