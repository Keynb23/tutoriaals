import { serve } from "@hono/node-server";
import { app } from "./app.js";

const PORT = 3001;

serve({ fetch: app.fetch, port: PORT }, (info) => {
  console.log(`\n🚀 Server running at http://localhost:${info.port}`);
  console.log(`   GET /api/user          → current user (Zod validated)`);
  console.log(`   GET /api/user/all      → all users`);
  console.log(`   GET /api/user/bad/data → malformed data (no Zod validation)`);
  console.log(`   GET /api/courses       → all courses`);
  console.log(`   GET /api/courses/:slug → single course\n`);
});
