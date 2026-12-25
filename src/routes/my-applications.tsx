import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/AppShell";
import { inputClass } from "@/components/list";
import { Button } from "@/components/ui/button";
import { STATUS_LABEL } from "@/lib/application-status";
import { deleteMyApplications, listMyApplications, saveMyApplication } from "@/lib/apply.functions";
import type { applicationStatuses } from "@/lib/apply-schemas";
import { copy, formatDay } from "@/lib/copy";
import { pick, type Lang } from "@/lib/i18n";
import { pageHead } from "@/lib/page-head";
import { usePrefs } from "@/lib/prefs";
import { hasStoredSession } from "@/lib/session";
import { useCatalog } from "@/lib/use-catalog";
import { clearPreparations } from "@/lib/use-preparation";

type Status = (typeof applicationStatuses)[number];

export const Route = createFileRoute("/my-applications")({
  head: () =>
    pageHead(
      "Applications in your account",
      "Your saved scheme applications, status and reminders.",
      true,
    ),
  component: MyApplicationsPage,
});

const NEXT: Record<Status, { en: string; hi: string; bn: string }> = {
  not_started: {
    en: "Collect your documents.",
    hi: "दस्तावेज़ इकट्ठा करें।",
    bn: "কাগজপত্র জোগাড় করুন।",
  },
  documents_ready: {
    en: "Go to the official place to apply.",
    hi: "आवेदन के लिए सरकारी जगह जाएँ।",
    bn: "আবেদন করতে সরকারি জায়গায় যান।",
  },
  applied: {
    en: "Keep your slip safe and check status later.",
    hi: "रसीद सँभालें और बाद में स्थिति देखें।",
    bn: "রসিদ রাখুন ও পরে অবস্থা দেখুন।",
  },
  approved: {
    en: "Check your bank passbook for payments.",
    hi: "भुगतान के लिए पासबुक देखें।",
    bn: "টাকার জন্য পাসবই দেখুন।",
  },
  need_help: {
    en: "Ask our team for a free call.",
    hi: "हमारी टीम से मुफ्त फोन कॉल माँगें।",
    bn: "আমাদের দলকে বিনামূল্যে ফোন করতে বলুন।",
  },
};

function MyApplicationsPage() {
  const { lang } = usePrefs();
  const [session, setSession] = useState<"loading" | "in" | "out">("loading");
  useEffect(() => {
    if (!hasStoredSession()) {
      setSession("out");
      return;
    }
    let alive = true;
    let stop = () => {};
    void import("@/integrations/supabase/client").then(({ supabase }) => {
      if (!alive) return;
      supabase.auth
        .getUser()
        .then(({ data }) => {
          if (alive) setSession(data.user ? "in" : "out");
        })
        .catch(() => {
          if (alive) setSession("out");
        });
      const sub = supabase.auth.onAuthStateChange((_event, state) => {
        if (alive) setSession(state?.user ? "in" : "out");
      });
      stop = () => sub.data.subscription.unsubscribe();
    });
    return () => {
      alive = false;
      stop();
    };
  }, []);
  return (
    <AppShell
      title={copy("accountApps", lang)}
      back={{ to: "/apply", label: copy("applications", lang) }}
      notice
    >
      {session === "loading" && <p role="status">{copy("loading", lang)}</p>}
      {session === "out" && <SignedOut lang={lang} />}
      {session === "in" && <MyApplications lang={lang} />}
    </AppShell>
  );
}

function SignedOut({ lang }: { lang: Lang }) {
  return (
    <div className="space-y-4">
      <p>
        {pick(
          {
            en: "An account is optional. Everything works without one. Sign in only if you want your applications on another phone, or after clearing this browser.",
            hi: "खाता बनाना ज़रूरी नहीं। इसके बिना भी सब कुछ चलता है। दूसरे फोन पर या ब्राउज़र साफ़ करने के बाद भी अपने आवेदन चाहिए, तभी साइन इन करें।",
            bn: "অ্যাকাউন্ট খোলা জরুরি নয়। অ্যাকাউন্ট ছাড়াই সব কিছু চলে। অন্য ফোনে বা ব্রাউজার মোছার পরেও আবেদন রাখতে চাইলে তবেই সাইন ইন করুন।",
          },
          lang,
        )}
      </p>
      <Button asChild>
        <Link to="/auth" search={{ next: "/my-applications" }}>
          {pick({ en: "Sign in", hi: "साइन इन करें", bn: "সাইন ইন করুন" }, lang)}
        </Link>
      </Button>
    </div>
  );
}

function MyApplications({ lang }: { lang: Lang }) {
  const qc = useQueryClient();
  const list = useServerFn(listMyApplications),
    save = useServerFn(saveMyApplication),
    remove = useServerFn(deleteMyApplications);
  const apps = useQuery({ queryKey: ["my-applications"], queryFn: () => list() });
  const { list: schemes } = useCatalog();
  const [error, setError] = useState(false);
  const run = async (task: () => Promise<unknown>) => {
    setError(false);
    try {
      await task();
    } catch {
      setError(true);
    }
    void qc.invalidateQueries({ queryKey: ["my-applications"] });
  };
  if (apps.isPending) return <p role="status">{copy("loading", lang)}</p>;
  if (apps.isError)
    return (
      <div role="alert">
        <p>
          {pick(
            {
              en: "Your applications did not load.",
              hi: "आपके आवेदन लोड नहीं हुए।",
              bn: "আপনার আবেদন লোড হয়নি।",
            },
            lang,
          )}
        </p>
        <Button variant="outline" className="mt-3" onClick={() => void apps.refetch()}>
          {copy("retry", lang)}
        </Button>
      </div>
    );
  if (!apps.data.length)
    return (
      <div>
        <p>
          {pick(
            {
              en: "Nothing saved yet. Open a scheme and choose “Save to my account”.",
              hi: "अभी कुछ नहीं सहेजा। कोई योजना खोलें और “मेरे खाते में सहेजें” चुनें।",
              bn: "এখনও কিছু রাখা হয়নি। একটি প্রকল্প খুলে “আমার অ্যাকাউন্টে রাখুন” বাছুন।",
            },
            lang,
          )}
        </p>
        <Button asChild className="mt-4">
          <Link to="/schemes">{copy("chooseScheme", lang)}</Link>
        </Button>
        <SignOut lang={lang} />
      </div>
    );
  return (
    <>
      {error && (
        <p role="alert" className="mb-3 text-destructive">
          {copy("notSent", lang)}
        </p>
      )}
      <ul className="divide-y divide-border border-y border-border">
        {apps.data.map((a) => {
          const status = a.status as Status;
          const name = schemes.find((x) => x.id === a.scheme_id)?.name[lang] ?? a.scheme_id;
          return (
            <li key={a.id} className="space-y-2 py-5">
              <h2 className="text-lg font-semibold">{name}</h2>
              {a.reference && (
                <p>
                  {copy("reference", lang)}: <strong className="break-all">{a.reference}</strong>
                </p>
              )}
              <select
                aria-label={`${name}: ${pick({ en: "Status", hi: "स्थिति", bn: "অবস্থা" }, lang)}`}
                value={status}
                className={inputClass}
                onChange={(e) =>
                  void run(() =>
                    save({
                      data: {
                        id: a.id,
                        scheme_id: a.scheme_id,
                        reference: a.reference,
                        status: e.target.value as Status,
                        reminder_date: a.reminder_date,
                        note: a.note,
                      },
                    }),
                  )
                }
              >
                {(Object.keys(STATUS_LABEL) as Status[]).map((x) => (
                  <option key={x} value={x}>
                    {STATUS_LABEL[x][lang]}
                  </option>
                ))}
              </select>
              <p>{NEXT[status][lang]}</p>
              {a.reminder_date && (
                <p className="text-muted-foreground">
                  {pick(
                    { en: "Reminder", hi: "याद दिलाने की तारीख", bn: "মনে করানোর তারিখ" },
                    lang,
                  )}
                  : {formatDay(a.reminder_date, lang)}
                </p>
              )}
              <Button
                variant="ghost"
                size="sm"
                className="px-0 underline underline-offset-4"
                onClick={() => void run(() => remove({ data: { id: a.id } }))}
              >
                {copy("delete", lang)}
              </Button>
            </li>
          );
        })}
      </ul>
      <Button
        variant="outline"
        className="mt-6 text-destructive"
        onClick={() => {
          if (
            window.confirm(
              pick(
                {
                  en: "Delete every application saved in your account?",
                  hi: "खाते में सहेजे सभी आवेदन हटाएँ?",
                  bn: "অ্যাকাউন্টে রাখা সব আবেদন মুছে ফেলবেন?",
                },
                lang,
              ),
            )
          )
            void run(async () => {
              await remove({ data: { id: null } });
              clearPreparations();
            });
        }}
      >
        {pick(
          { en: "Delete all my data", hi: "मेरा सारा डेटा हटाएँ", bn: "আমার সব তথ্য মুছুন" },
          lang,
        )}
      </Button>
      <SignOut lang={lang} />
    </>
  );
}

function SignOut({ lang }: { lang: Lang }) {
  const qc = useQueryClient();
  return (
    <Button
      variant="ghost"
      className="mt-3 block px-0 underline underline-offset-4"
      onClick={async () => {
        qc.removeQueries({ queryKey: ["my-applications"] });
        const { supabase } = await import("@/integrations/supabase/client");
        await supabase.auth.signOut();
      }}
    >
      {pick({ en: "Sign out", hi: "साइन आउट करें", bn: "সাইন আউট করুন" }, lang)}
    </Button>
  );
}
