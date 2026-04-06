import { Hono } from "hono";
import { fakeCourses } from "../data/courses.js";

const courseRoutes = new Hono();

courseRoutes.get("/", (c) => {
  return c.json({ data: fakeCourses });
});

courseRoutes.get("/:slug", (c) => {
  const slug = c.req.param("slug");
  const course = fakeCourses.find((course) => course.slug === slug);
  if (!course) {
    return c.json({ error: "Course not found" }, 404);
  }
  return c.json({ data: course });
});

export { courseRoutes };
