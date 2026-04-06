import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { UserSchema } from "../schemas/user.schema";
import { useUserStore } from "../store/userStore";

async function fetchCurrentUser() {
  const res = await fetch("/api/user");
  if (!res.ok) throw new Error("Failed to fetch user");
  const json = await res.json();
  // Zod parses here — if the server returns bad data, this throws
  // and TanStack Query puts the query in "error" state
  return UserSchema.parse(json.data);
}

export function useUser() {
  const setUser = useUserStore((s) => s.setUser);

  const query = useQuery({
    queryKey: ["currentUser"],
    queryFn: fetchCurrentUser,
    staleTime: 30_000,
  });

  // When the query succeeds, promote the data into Zustand global store
  // This is the bridge between "server state" (TanStack Query) and "client state" (Zustand)
  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
  }, [query.data, setUser]);

  return query;
}

export async function fetchBadUser() {
  const res = await fetch("/api/user/bad/data");
  if (!res.ok) throw new Error("Failed to fetch");
  const json = await res.json();
  // This WILL throw a ZodError because the data is malformed
  return UserSchema.parse(json.data);
}
