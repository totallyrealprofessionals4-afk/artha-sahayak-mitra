import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { addWorkshopSession, registrationOverview } from "@/lib/workshop-registration.functions";

export function WorkshopRegistrations() {
  const overview = useServerFn(registrationOverview);
  const add = useServerFn(addWorkshopSession);
  const qc = useQueryClient();
  const query = useQuery({ queryKey: ["workshop-registrations-admin"], queryFn: () => overview() });
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <section className="py-5">
      <h2 className="font-display text-2xl font-bold">Dates & registrations</h2>
      <form
        className="mt-5 grid max-w-xl gap-4"
        onSubmit={async (event) => {
          event.preventDefault();
          const form = event.currentTarget;
          const values = new FormData(form);
          setBusy(true);
          setMessage("");
          try {
            await add({
              data: {
                title: String(values.get("title")),
                starts_at: new Date(
                  `${values.get("date")}T${values.get("time")}:00+05:30`,
                ).toISOString(),
                venue: String(values.get("venue")),
                published: true,
              },
            });
            form.reset();
            await qc.invalidateQueries({ queryKey: ["workshop-registrations-admin"] });
            await qc.invalidateQueries({ queryKey: ["workshop-sessions"] });
            setMessage("Workshop date published.");
          } catch {
            setMessage("Choose a future date and fill in the workshop details. Please try again.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <label className="grid gap-2">
          Workshop title
          <Input name="title" required maxLength={150} />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="grid gap-2">
            Date (IST)
            <Input name="date" type="date" required />
          </label>
          <label className="grid gap-2">
            Time (IST)
            <Input name="time" type="time" required />
          </label>
        </div>
        <label className="grid gap-2">
          Venue or online link
          <Input name="venue" required maxLength={500} />
        </label>
        <Button disabled={busy}>
          <CalendarPlus />
          {busy ? "Saving…" : "Publish workshop date"}
        </Button>
      </form>
      {message && (
        <p role="status" className="mt-4">
          {message}
        </p>
      )}
      {query.isPending ? (
        <p className="py-5">Loading registrations…</p>
      ) : query.isError ? (
        <p role="alert" className="py-5 text-destructive">
          Registrations could not load.
        </p>
      ) : (
        <>
          <div className="mt-6 divide-y divide-border">
            {query.data.sessions.map((session) => (
              <div key={session.id} className="py-3">
                <h3 className="font-bold">{session.title}</h3>
                <p className="break-words text-muted-foreground">
                  {new Date(session.starts_at).toLocaleString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  })}{" "}
                  IST · {session.venue}
                </p>
              </div>
            ))}
          </div>
          <h3 className="mt-6 text-xl font-bold">
            Private registrations ({query.data.registrations.length})
          </h3>
          {!query.data.registrations.length && (
            <p className="py-5 text-muted-foreground">No registrations received yet.</p>
          )}
          {query.data.registrations.map((entry) => (
            <article key={entry.id} className="space-y-2 border-b border-border py-5">
              <h4 className="text-lg font-bold">{entry.participant_name}</h4>
              <p>{query.data.sessions.find((session) => session.id === entry.session_id)?.title}</p>
              <p className="break-all">
                {entry.email} {entry.phone && `· ${entry.phone}`}
              </p>
              <p className="text-sm text-muted-foreground">
                {new Date(entry.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}{" "}
                IST · Confirmation email: {entry.email_status === "sent" ? "Sent" : "Not sent"}
              </p>
            </article>
          ))}
        </>
      )}
    </section>
  );
}
