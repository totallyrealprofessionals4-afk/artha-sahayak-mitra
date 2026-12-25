import { createFileRoute } from "@tanstack/react-router";
import { publicClient } from "@/lib/community-public.server";

// Published, upcoming workshop dates for the native app.
export const Route = createFileRoute("/api/v1/workshops")({
  server: {
    handlers: {
      GET: async () => {
        const { data, error } = await publicClient()
          .from("workshop_sessions")
          .select("id,title,starts_at,venue")
          .eq("published", true)
          .gt("starts_at", new Date().toISOString())
          .order("starts_at");
        if (error) return Response.json({ error: "unavailable" }, { status: 503 });
        return Response.json(
          { sessions: data ?? [] },
          { headers: { "Cache-Control": "public, max-age=60" } },
        );
      },
    },
  },
});
