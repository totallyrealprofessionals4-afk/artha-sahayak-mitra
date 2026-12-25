import { createFileRoute } from "@tanstack/react-router";
import { registrationSchema } from "@/lib/workshop-registration-schemas";
import { handleForm } from "@/lib/api-form.server";
import { saveRegistration } from "@/lib/intake.server";

export const Route = createFileRoute("/api/v1/register")({
  server: {
    handlers: { POST: ({ request }) => handleForm(request, registrationSchema, saveRegistration) },
  },
});
