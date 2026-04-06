import { z } from "zod";

// This schema mirrors the server's schema.
// In a real monorepo you'd share this via a "packages/schemas" workspace.
// Here we duplicate it on purpose — to show that BOTH sides validate.
export const UserSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2).max(50),
  email: z.string().email(),
  role: z.enum(["student", "instructor", "admin"]),
  avatar: z.string().url(),
  enrolledCourses: z.array(z.string()),
  completedCourses: z.array(z.string()),
  createdAt: z.string().datetime(),
  bio: z.string().optional(),
});

export type User = z.infer<typeof UserSchema>;

// For the react-hook-form demo
export const RegisterSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  role: z.enum(["student", "instructor"], { message: "Please select a role" }),
  bio: z.string().max(200, "Bio must be under 200 characters").optional(),
});

export type RegisterFormData = z.infer<typeof RegisterSchema>;
