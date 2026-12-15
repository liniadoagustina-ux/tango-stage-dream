import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/es/artists")({
  staticData: { sitemap: false },
  beforeLoad: () => {
    throw redirect({ to: "/es/show", statusCode: 301 });
  },
});
