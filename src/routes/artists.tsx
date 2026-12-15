import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/artists")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/show", statusCode: 301 });
  },
});
