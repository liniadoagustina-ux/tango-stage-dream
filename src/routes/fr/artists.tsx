import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/fr/artists")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/fr/show", statusCode: 301 });
  },
});
