import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/reset-password")({
  head: () => pageHead("Reset password", "Set a new workshop team password.", true),
  component: ResetPassword,
});
function ResetPassword() {
  const [valid, setValid] = useState(false);
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    setValid(hash.get("type") === "recovery");
  }, []);
  return (
    <main className="mx-auto max-w-md px-5 py-10">
      <h1 className="font-display text-3xl font-bold">Reset password</h1>
      {valid ? (
        <form
          method="post"
          className="mt-6 grid gap-4"
          onSubmit={async (e) => {
            e.preventDefault();
            setBusy(true);
            const f = new FormData(e.currentTarget);
            const p = String(f.get("password"));
            if (p.length < 8 || p !== f.get("confirm")) {
              setMessage("Passwords must match and have at least 8 characters.");
              setBusy(false);
              return;
            }
            const r = await supabase.auth.updateUser({ password: p });
            setMessage(
              r.error
                ? "Password could not be changed. Request a new reset link."
                : "Password updated.",
            );
            setBusy(false);
          }}
        >
          <label className="grid gap-2">
            New password
            <Input name="password" type="password" required minLength={8} maxLength={128} />
          </label>
          <label className="grid gap-2">
            Confirm password
            <Input name="confirm" type="password" required minLength={8} maxLength={128} />
          </label>
          <Button disabled={busy}>Save password</Button>
        </form>
      ) : (
        <p className="mt-4">Open the password reset link from your email.</p>
      )}
      {message && (
        <p role="status" className="mt-4">
          {message}
        </p>
      )}
      <Button asChild variant="ghost" className="mt-5">
        <Link to="/auth">Back to sign-in</Link>
      </Button>
    </main>
  );
}
