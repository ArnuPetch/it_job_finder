import Elysia, { status, t } from "elysia";
import { authPlugin } from "../../libs/auth/plugin";
import { createProfile, getProfileById, updateProfile } from "./service";
import { _insertProfileDTO, _updateProfileDTO } from "../../libs/database/dto";

export const profileRoute = new Elysia({ prefix: "/profiles" })
  .use(authPlugin)
  .get(
    "/:id",
    async ({ params: { id } }) => {
      const result = await getProfileById(id);
      return status(result.status, {
        data: result.data,
        message: result.message,
      });
    },
    { params: t.Object({ id: t.String() }) },
  )
  .post(
    "/",
    async ({ user, body }) => {
      const result = await createProfile(user, body);
      return status(result.status, {
        data: result.data,
        message: result.message,
      });
    },
    {
      auth: true,
      body: t.Omit(_insertProfileDTO, ["userId", "createdAt", "updatedAt"]),
    },
  )
  .put(
    "/",
    async ({ user, body }) => {
      const result = await updateProfile(user, body);
      return status(result.status, {
        data: result.data,
        message: result.message,
      });
    },
    {
      role: "seeker",
      body: t.Omit(_updateProfileDTO, ["userId", "createdAt", "updatedAt"]),
    },
  );
