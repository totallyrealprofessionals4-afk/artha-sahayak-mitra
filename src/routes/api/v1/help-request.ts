import { createFileRoute } from "@tanstack/react-router";
import { helpRequestSchema } from "@/lib/apply-schemas";
import { handleForm } from "@/lib/api-form.server";
import { saveHelpRequest } from "@/lib/intake.server";

export const Route = createFileRoute("/api/v1/help-request")({
  server: {
    handlers: { POST: ({ request }) => handleForm(request, helpRequestSchema, saveHelpRequest) },
  },
});
