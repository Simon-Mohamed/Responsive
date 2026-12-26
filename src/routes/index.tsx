import { createFileRoute, redirect } from "@tanstack/react-router";

// No dashboard by design: the root URL opens Day 1.
export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/$day", params: { day: "day-1" } });
  },
});
