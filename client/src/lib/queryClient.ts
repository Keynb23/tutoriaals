import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,        // data is "fresh" for 30s — won't refetch
      retry: 1,                  // retry once on failure
      refetchOnWindowFocus: true, // refetch when you tab back in
    },
  },
});
