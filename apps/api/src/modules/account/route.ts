import { Elysia, t } from "elysia";
import { authPlugin } from "../../libs/auth/plugin";
import { getUserData } from "./service";

export const accountRoute = new Elysia({ prefix: "/accounts" })
  .use(authPlugin)
  .get(
    "/me",
    ({ user, query }) => {
      if (query.info) {
        return getUserData(user);
      }
      return user;
    },
    {
      auth: true,
      query: t.Object({
        info: t.Boolean(),
      }),
    },
  );
