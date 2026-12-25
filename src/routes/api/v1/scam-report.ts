import { createFileRoute } from "@tanstack/react-router";
import { reportSchema } from "@/lib/community-schemas";
import { handleForm } from "@/lib/api-form.server";
import { saveScamReport } from "@/lib/intake.server";

export const Route = createFileRoute("/api/v1/scam-report")({
  server: {
    handlers: { POST: ({ request }) => handleForm(request, reportSchema, saveScamReport) },
  },
});
