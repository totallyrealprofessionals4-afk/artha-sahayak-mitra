// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

// Lovable writes the client build to dist/client; a plain `vite build` (nitro) uses .output/public.
const onLovable =
  process.env["LOVABLE_SANDBOX"] === "1" || Boolean(process.env["DEV_SERVER__PROJECT_PATH"]);
const clientDir = onLovable ? "dist/client" : ".output/public";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      VitePWA({
        outDir: clientDir,
        filename: "sw.js",
        registerType: "autoUpdate",
        injectRegister: null,
        manifest: false, // served from public/manifest.webmanifest
        devOptions: { enabled: false },
        workbox: {
          navigateFallback: null,
          // Cache only what reading offline needs. Keep this list small: every file here is
          // downloaded in the background on a visitor's first visit.
          globPatterns: [
            "assets/*.{js,css,webp}",
            "assets/{tall,name-bn,name-hi,name-en,name-mr,name-ks,house,book,pot,umbrella,phone,sun,shield,papers,purse}-*.bin",
            "offline.html",
            "icons/icon-192.png",
          ],
          globIgnores: [
            "**/tall-{sand,aurora,deccan,mist}-*.bin",
            "**/{admin,auth,reset-password,about,client,chat,library,browser,TalkMode,VoiceAnswer}*.js",
            "team/**",
            "screenshots/**",
          ],
          maximumFileSizeToCacheInBytes: 400 * 1024,
          runtimeCaching: [
            {
              // Screens left out above are cached when someone opens them.
              urlPattern: ({ url, sameOrigin }) =>
                sameOrigin && url.pathname.startsWith("/assets/"),
              handler: "CacheFirst",
              options: { cacheName: "artha-assets", expiration: { maxEntries: 60 } },
            },
            {
              urlPattern: ({ request, url }) =>
                request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
              handler: "NetworkFirst",
              options: {
                networkTimeoutSeconds: 4,
                precacheFallback: { fallbackURL: "offline.html" },
              },
            },
          ],
        },
      }),
    ],
  },
});
