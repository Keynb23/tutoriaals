import { Hono } from "hono";
import { fakeUsers, malformedUser } from "../data/users.js";
import { UserSchema } from "../schemas/user.schema.js";

const userRoutes = new Hono();

// GET /api/user — current logged-in user (first user in our fake data)
userRoutes.get("/", (c) => {
  const user = fakeUsers[0];
  // Zod validates before we send — if our data is bad, we catch it here
  const parsed = UserSchema.parse(user);
  return c.json({ data: parsed, source: "validated-by-zod" });
});

// GET /api/users — all users
userRoutes.get("/all", (c) => {
  const parsed = fakeUsers.map((u) => UserSchema.parse(u));
  return c.json({ data: parsed });
});

// GET /api/users/:id
userRoutes.get("/:id", (c) => {
  const id = c.req.param("id");
  const user = fakeUsers.find((u) => u.id === id);
  if (!user) {
    return c.json({ error: "User not found" }, 404);
  }
  const parsed = UserSchema.parse(user);
  return c.json({ data: parsed });
});

// GET /api/users/bad — intentionally returns malformed data WITHOUT Zod
// The CLIENT-SIDE Zod will catch this and throw an error
// Used in the Zod course tab to demonstrate client-side validation
userRoutes.get("/bad/data", (c) => {
  return c.json({ data: malformedUser, note: "This data was NOT validated by Zod on the server" });
});

export { userRoutes };
