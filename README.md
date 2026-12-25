# Artha Sahayak

Money lessons, scam safety and government scheme guidance in Bengali, Hindi and English.
An independent educational project in West Bengal, not a government service.

| Folder | What it is |
| --- | --- |
| `src/` | Website (TanStack Start, React, Tailwind). Synced with Lovable. |
| `src/lib/` | Content, scheme matching, progress and translations shared by both apps. |
| `mobile/` | Native Android and iOS app (Expo, React Native). Native screens, no WebView. |

## Website

```sh
bun install
bun run dev         # local server
bun run typecheck
bun run test
bun run build
```

## Native app

Publish the website first. The app reads schemes and workshop dates from `/api/v1/*` on it.

```sh
cd mobile
npm install
npm run typecheck
npm test
npm run android     # needs Android Studio (SDK and an emulator or phone)
npm run ios         # needs a Mac with Xcode
```

To use a test server: `EXPO_PUBLIC_API_URL=https://your-test-site npm run android`.

### Development build or store release

- **Development build** (`npm run android` / `npm run ios`): for your own phone or an emulator. It is slower than the real app and cannot go to a store.
- **Test APK to share**: `npx eas-cli@latest build -p android --profile preview`. Builds online with a free Expo account, no Android Studio needed.
- **Store release**: `npx eas-cli@latest build -p android --profile production` makes the `.aab` for Play Console; use `-p ios` for App Store Connect. iOS needs a paid Apple Developer account.

The Android package name is `com.arthasahayak.twa`, the same as the current Play Store app, so the native app can replace it as an update. That only works if it is **signed with the same upload key** and `versionCode` in `mobile/app.json` is higher than the last one uploaded. If the key is lost, ask Google for an upload key reset in Play Console, or choose a new package name before the first release.

## Before measuring speed on a phone

Use a release build (`npx expo run:android --variant release`), not a development build.

```sh
adb shell am force-stop com.arthasahayak.twa
adb shell am start -W com.arthasahayak.twa/.MainActivity   # TotalTime = cold start
adb shell dumpsys gfxinfo com.arthasahayak.twa             # janky frames after scrolling Schemes
adb shell dumpsys meminfo com.arthasahayak.twa             # memory (TOTAL PSS)
```

## Translations

See `TRANSLATION_REVIEW.md` for what a native speaker still needs to check.
