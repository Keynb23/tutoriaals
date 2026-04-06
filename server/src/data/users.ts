import type { User } from "../schemas/user.schema.js";

export const fakeUsers: User[] = [
  {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Alex Rivera",
    email: "alex.rivera@devco.io",
    role: "student",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    enrolledCourses: ["nullish", "destructuring", "tanstack-query"],
    completedCourses: ["truthy-falsy"],
    createdAt: "2024-01-15T10:30:00.000Z",
    bio: "Frontend dev learning the stack",
  },
  {
    id: "6ba7b810-9dad-11d1-80b4-00c04fd430c8",
    name: "Jordan Kim",
    email: "jordan@techacademy.dev",
    role: "instructor",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jordan",
    enrolledCourses: [],
    completedCourses: ["nullish", "destructuring", "zod", "zustand", "jotai", "react-hook-form"],
    createdAt: "2023-06-01T08:00:00.000Z",
    bio: "Full-stack TypeScript engineer & teacher",
  },
  {
    id: "6ba7b811-9dad-11d1-80b4-00c04fd430c8",
    name: "Sam Chen",
    email: "sam@platform.io",
    role: "admin",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sam",
    enrolledCourses: [],
    completedCourses: [],
    createdAt: "2022-03-20T14:00:00.000Z",
  },
  {
    id: "6ba7b812-9dad-11d1-80b4-00c04fd430c8",
    name: "Taylor Moss",
    email: "taylor.moss@learn.dev",
    role: "student",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Taylor",
    enrolledCourses: ["zod", "react-hook-form", "react-aria"],
    completedCourses: ["optional-chaining"],
    createdAt: "2024-03-10T09:15:00.000Z",
    bio: "Self-taught dev, loving TypeScript",
  },
];

// Intentionally malformed - missing email, wrong role type
// Used to demonstrate Zod catching errors
export const malformedUser = {
  id: "not-a-uuid",
  name: "B",
  email: "not-an-email",
  role: "superuser", // not in the enum
  avatar: "not-a-url",
  enrolledCourses: "not-an-array", // wrong type
  completedCourses: [],
  createdAt: "not-a-datetime",
};
