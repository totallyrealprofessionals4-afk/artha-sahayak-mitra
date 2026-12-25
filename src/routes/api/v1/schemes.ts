import { createFileRoute } from "@tanstack/react-router";
import { publicClient } from "@/lib/community-public.server";

// Public scheme list for the native app. The app keeps a bundled copy for offline use.
export const Route = createFileRoute("/api/v1/schemes")({
  server: {
    handlers: {
      GET: async () => {
        const { data, error } = await publicClient()
          .from("schemes")
          .select("*")
          .eq("active", true)
          .order("sort_order");
        if (error) return Response.json({ error: "unavailable" }, { status: 503 });
        return Response.json(
          { schemes: data ?? [] },
          { headers: { "Cache-Control": "public, max-age=300" } },
        );
      },
    },
  },
});
