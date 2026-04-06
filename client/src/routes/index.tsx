import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/courses/$slug", params: { slug: "nullish" } });
  },
  component: () => null,
});
