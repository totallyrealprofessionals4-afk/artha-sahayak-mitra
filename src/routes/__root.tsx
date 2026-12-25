import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { LanguageCloths } from "@/components/intro/LanguageCloths";
import { setupServiceWorker } from "@/lib/pwa";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { hasStoredSession } from "@/lib/session";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-5xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const reportableError = error instanceof Error ? error : new Error(String(error));
  const router = useRouter();
  useEffect(() => {
    reportLovableError(reportableError, { boundary: "tanstack_root_error_component" });
  }, [reportableError]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, viewport-fit=cover" },
      { title: "Artha Sahayak — Money & scheme helper for West Bengal" },
      {
        name: "description",
        content:
          "Money lessons, scam safety and government scheme guidance in Bengali, Hindi and English. An independent educational project in West Bengal.",
      },
      { name: "author", content: "Artha Sahayak" },
      { name: "theme-color", content: "#073b3a" },
      { property: "og:title", content: "Artha Sahayak — Money & scheme helper for West Bengal" },
      {
        property: "og:description",
        content:
          "Money lessons, scam safety and government scheme guidance in Bengali, Hindi and English. An independent educational project in West Bengal.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Artha Sahayak — Money & scheme helper for West Bengal" },
      {
        name: "twitter:description",
        content:
          "Money lessons, scam safety and government scheme guidance in Bengali, Hindi and English. An independent educational project in West Bengal.",
      },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/favicon-16.png", type: "image/png", sizes: "16x16" },
      { rel: "icon", href: "/favicon-32.png", type: "image/png", sizes: "32x32" },
      { rel: "icon", href: "/favicon.png", type: "image/png", sizes: "96x96" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

// Pages are served in Bengali. If this phone has another language saved, hold the first paint
// until the app has switched, so nobody sees the page change language in front of them.
const LANG_SCRIPT = `try{var b=localStorage.getItem("artha.big-text");if(b==="1"||b==="2")document.documentElement.dataset.bigText=b==="2"?"xl":"";if(localStorage.getItem("artha.calm")==="1")document.documentElement.dataset.calm="";if(location.pathname==="/"&&!localStorage.getItem("artha.intro-seen")&&localStorage.getItem("artha.calm")!=="1"&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="on";var l=localStorage.getItem("artha.lang"),d=document.documentElement,t=localStorage.getItem("artha.theme");d.dataset.theme=t||{hi:"sand",en:"aurora",mr:"deccan",ks:"mist"}[l]||"bengal";if((!l||!localStorage.getItem("artha.age"))&&!/^\\/(admin|auth|reset-password)/.test(location.pathname)){d.dataset.pick=l?"age":"on";setTimeout(function(){if(!document.getElementById("cloths"))delete d.dataset.pick},9000)}if(l&&l!=="bn"){d.dataset.langPending="1";d.lang=l==="en"?"en":"hi";setTimeout(function(){delete d.dataset.langPending},4000)}}catch(e){}`;

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="bn" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_SCRIPT }} />
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const router = useRouter();
  useEffect(() => {
    delete document.documentElement.dataset["langPending"];
    void setupServiceWorker();
  }, []);
  useEffect(() => {
    // The account library is large. Load it only for people who have signed in on this device.
    if (!hasStoredSession()) return;
    let stop = () => {};
    let gone = false;
    void import("@/integrations/supabase/client").then(({ supabase }) => {
      if (gone) return;
      const { data } = supabase.auth.onAuthStateChange((event) => {
        if (event !== "SIGNED_IN" && event !== "SIGNED_OUT" && event !== "USER_UPDATED") return;
        router.invalidate();
        if (event !== "SIGNED_OUT") queryClient.invalidateQueries();
      });
      stop = () => data.subscription.unsubscribe();
    });
    return () => {
      gone = true;
      stop();
    };
  }, [router, queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <LanguageCloths />
    </QueryClientProvider>
  );
}
