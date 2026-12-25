import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { safeNext } from "@/lib/auth-next";
import { saveProfile } from "@/lib/community.functions";
import { pageHead } from "@/lib/page-head";
export const Route = createFileRoute("/auth")({
  head: () =>
    pageHead(
      "Sign in",
      "Sign in to save your scheme applications or open the Artha Sahayak team workspace.",
      true,
    ),
  validateSearch: (s: Record<string, unknown>): { next?: string } => {
    const n = safeNext(s["next"]);
    return n ? { next: n } : {};
  },
  component: AuthPage,
});
function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup" | "forgot">("signin");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();
  const profile = useServerFn(saveProfile);
  const { next } = useSearch({ from: "/auth" });
  const go = () => {
    if (next === "/my-applications") navigate({ to: "/my-applications" });
    else navigate({ to: "/admin" });
  };
  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) go();
    });
  }, [navigate]);
  return (
    <main className="mx-auto min-h-screen max-w-md px-5 py-10">
      <Button asChild variant="ghost" className="px-0">
        <Link to="/">← Back to app</Link>
      </Button>
      <p className="mt-7 font-bold text-primary">Smart Money, Safe Money</p>
      <h1 className="mt-2 font-display text-3xl font-bold">
        {next === "/my-applications" ? "Sign in to save your applications" : "Sign in"}
      </h1>
      <p className="mt-3 text-muted-foreground">
        You can use every part of Artha Sahayak without an account. Sign in only to keep your saved
        applications, or to open the team workspace. Creating an account does not grant
        administrator access.
      </p>
      <form
        method="post"
        className="mt-6 grid gap-4"
        onSubmit={async (e) => {
          e.preventDefault();
          setBusy(true);
          setMessage("");
          const f = new FormData(e.currentTarget);
          try {
            const email = z.string().email().max(255).parse(f.get("email"));
            const password =
              mode === "forgot" ? "" : z.string().min(8).max(128).parse(f.get("password"));
            if (mode === "forgot") {
              const r = await supabase.auth.resetPasswordForEmail(email, {
                redirectTo: window.location.origin + "/reset-password",
              });
              if (r.error) throw r.error;
              setMessage("Check your email for a password reset link.");
            } else if (mode === "signup") {
              const name = z.string().trim().min(1).max(100).parse(f.get("name"));
              const r = await supabase.auth.signUp({
                email,
                password,
                options: {
                  emailRedirectTo: window.location.origin + "/auth",
                  data: { display_name: name },
                },
              });
              if (r.error) throw r.error;
              if (r.data.session) {
                await profile({ data: { display_name: name, avatar_url: "" } });
                go();
              } else setMessage("Check your email to confirm your account, then sign in.");
            } else {
              const r = await supabase.auth.signInWithPassword({ email, password });
              if (r.error) throw r.error;
              go();
            }
          } catch {
            setMessage(
              "Could not continue. Check your details and try again. Use a password of at least 8 characters.",
            );
          } finally {
            setBusy(false);
          }
        }}
      >
        {mode === "signup" && (
          <label className="grid gap-2">
            Display name
            <Input name="name" required maxLength={100} />
          </label>
        )}
        <label className="grid gap-2">
          Email
          <Input name="email" type="email" required maxLength={255} />
        </label>
        {mode !== "forgot" && (
          <label className="grid gap-2">
            Password
            <Input
              name="password"
              type="password"
              required
              minLength={8}
              maxLength={128}
              autoComplete={mode === "signup" ? "new-password" : "current-password"}
            />
          </label>
        )}
        <Button type="submit" disabled={busy}>
          {busy
            ? "Please wait…"
            : mode === "signup"
              ? "Create account"
              : mode === "forgot"
                ? "Send reset link"
                : "Sign in"}
        </Button>
      </form>
      <Button
        variant="outline"
        className="mt-4 w-full"
        disabled={busy}
        onClick={async () => {
          setBusy(true);
          const r = await lovable.auth.signInWithOAuth("google", {
            redirect_uri: window.location.origin + "/auth",
          });
          if (r.error) setMessage("Google sign-in could not complete.");
          else if (!r.redirected) go();
          setBusy(false);
        }}
      >
        Continue with Google
      </Button>
      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          variant="ghost"
          onClick={() => {
            setMode(mode === "signup" ? "signin" : "signup");
            setMessage("");
          }}
        >
          {mode === "signup" ? "Sign in instead" : "Create account"}
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setMode(mode === "forgot" ? "signin" : "forgot");
            setMessage("");
          }}
        >
          {mode === "forgot" ? "Back to sign-in" : "Forgot password?"}
        </Button>
      </div>
      {message && (
        <p role="status" className="mt-4 text-lg">
          {message}
        </p>
      )}
    </main>
  );
}
