import { useEffect, useState } from "react";
import { Download, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { pick, type Lang } from "@/lib/i18n";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

/**
 * Website installation with browser prompts and manual home-screen instructions.
 * Hidden once installed, and hidden inside the Play Store app (it runs standalone).
 */
export function InstallButton({ lang }: { lang: Lang }) {
  const [promptEvent, setPromptEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [instructions, setInstructions] = useState<"iphone" | "android" | null>(null);
  const [installing, setInstalling] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia?.("(display-mode: standalone)").matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    if (standalone) setInstalled(true);

    const onPrompt = (event: Event) => {
      event.preventDefault();
      setPromptEvent(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setPromptEvent(null);
    };

    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  if (installed) return null;

  const install = async () => {
    const event = promptEvent;
    if (!event) {
      setInstructions("android");
      return;
    }
    setInstalling(true);
    setPromptEvent(null);
    try {
      await event.prompt();
      const choice = await event.userChoice;
      if (choice.outcome === "accepted") setInstalled(true);
    } catch {
      setInstructions("android");
    } finally {
      setInstalling(false);
    }
  };

  return (
    <section className="mt-8 border-t border-border pt-6">
      <h2 className="text-xl font-bold">
        {pick(
          {
            en: "Install Artha Sahayak",
            hi: "अर्थ सहायक इंस्टॉल करें",
            bn: "অর্থ সহায়ক ইনস্টল করুন",
          },
          lang,
        )}
      </h2>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Button
          onClick={install}
          disabled={installing}
          variant="outline"
          className="h-auto w-full whitespace-normal py-3"
        >
          <Download className="size-6 shrink-0" />
          {pick(
            {
              en: "Install on Android",
              hi: "Android पर इंस्टॉल करें",
              bn: "Android-এ ইনস্টল করুন",
            },
            lang,
          )}
        </Button>
        <Button
          onClick={() => setInstructions("iphone")}
          variant="outline"
          className="h-auto w-full whitespace-normal py-3"
        >
          <Smartphone className="size-6 shrink-0" />
          {pick(
            { en: "Install on iPhone", hi: "iPhone पर इंस्टॉल करें", bn: "iPhone-এ ইনস্টল করুন" },
            lang,
          )}
        </Button>
      </div>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {pick(
          {
            en: "Add the website app to your home screen. No Play Store or App Store needed. iPhone installation uses Safari’s Share menu.",
            hi: "वेबसाइट ऐप को होम स्क्रीन पर जोड़ें। Play Store या App Store की ज़रूरत नहीं। iPhone पर Safari के शेयर मेनू का उपयोग करें।",
            bn: "ওয়েবসাইট অ্যাপটি হোম স্ক্রিনে যোগ করুন। Play Store বা App Store লাগবে না। iPhone-এ Safari-এর শেয়ার মেনু ব্যবহার করুন।",
          },
          lang,
        )}
      </p>
      <Dialog
        open={instructions !== null}
        onOpenChange={(open) => {
          if (!open) setInstructions(null);
        }}
      >
        <DialogContent className="max-h-[85dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-lg">
          <DialogHeader>
            <DialogTitle>
              {instructions === "iphone"
                ? pick(
                    {
                      en: "Install on iPhone",
                      hi: "iPhone पर इंस्टॉल करें",
                      bn: "iPhone-এ ইনস্টল করুন",
                    },
                    lang,
                  )
                : pick(
                    {
                      en: "Install on Android",
                      hi: "Android पर इंस्टॉल करें",
                      bn: "Android-এ ইনস্টল করুন",
                    },
                    lang,
                  )}
            </DialogTitle>
            <DialogDescription>
              {pick(
                {
                  en: "Follow these steps on your phone to add the app icon to your home screen.",
                  hi: "ऐप का आइकन होम स्क्रीन पर जोड़ने के लिए अपने फ़ोन पर ये चरण पूरे करें।",
                  bn: "হোম স্ক্রিনে অ্যাপের আইকন যোগ করতে আপনার ফোনে এই ধাপগুলি অনুসরণ করুন।",
                },
                lang,
              )}
            </DialogDescription>
          </DialogHeader>
          <ol className="list-decimal space-y-3 pl-5 text-base leading-relaxed">
            {(instructions === "iphone"
              ? [
                  pick(
                    {
                      en: "Open arthasahayak.com in Safari on your iPhone. If you opened it inside another app, copy the website address into Safari first.",
                      hi: "अपने iPhone पर Safari में arthasahayak.com खोलें। किसी अन्य ऐप में खुला हो तो पहले वेबसाइट का पता Safari में खोलें।",
                      bn: "iPhone-এর Safari-তে arthasahayak.com খুলুন। অন্য অ্যাপের মধ্যে খোলা থাকলে আগে ঠিকানাটি Safari-তে খুলুন।",
                    },
                    lang,
                  ),
                  pick(
                    {
                      en: "Tap Share (the square with an upward arrow). You may need to open Safari’s menu to find Share.",
                      hi: "शेयर दबाएँ (ऊपर तीर वाला चौकोर)। शेयर खोजने के लिए Safari का मेनू खोलना पड़ सकता है।",
                      bn: "শেয়ার চাপুন (উপরের দিকে তীরযুক্ত বর্গ)। শেয়ার খুঁজতে Safari-এর মেনু খুলতে হতে পারে।",
                    },
                    lang,
                  ),
                  pick(
                    {
                      en: "Scroll down and choose Add to Home Screen. If missing, use Edit Actions to add it.",
                      hi: "नीचे स्क्रॉल करके Add to Home Screen चुनें। न मिले तो Edit Actions से जोड़ें।",
                      bn: "নিচে স্ক্রল করে Add to Home Screen বেছে নিন। না থাকলে Edit Actions দিয়ে যোগ করুন।",
                    },
                    lang,
                  ),
                  pick(
                    {
                      en: "Keep Open as Web App on if shown, then tap Add. Open Artha Sahayak from your home screen.",
                      hi: "Open as Web App दिखे तो चालू रखें, फिर Add दबाएँ। होम स्क्रीन से अर्थ सहायक खोलें।",
                      bn: "Open as Web App দেখালে চালু রাখুন, তারপর Add চাপুন। হোম স্ক্রিন থেকে অর্থ সহায়ক খুলুন।",
                    },
                    lang,
                  ),
                ]
              : [
                  pick(
                    {
                      en: "Open arthasahayak.com in Chrome on your Android phone, rather than inside WhatsApp or Instagram.",
                      hi: "अपने Android फ़ोन पर WhatsApp या Instagram के बजाय Chrome में arthasahayak.com खोलें।",
                      bn: "Android ফোনে WhatsApp বা Instagram-এর বদলে Chrome-এ arthasahayak.com খুলুন।",
                    },
                    lang,
                  ),
                  pick(
                    {
                      en: "Tap Chrome’s three-dot menu and choose Add to Home screen or Install app. The wording depends on your browser.",
                      hi: "Chrome का तीन बिंदुओं वाला मेनू खोलें और Add to Home screen या Install app चुनें। शब्द ब्राउज़र के अनुसार अलग हो सकते हैं।",
                      bn: "Chrome-এর তিন-বিন্দু মেনু খুলে Add to Home screen বা Install app বেছে নিন। ব্রাউজার অনুযায়ী লেখাটি আলাদা হতে পারে।",
                    },
                    lang,
                  ),
                  pick(
                    {
                      en: "Confirm Install or Add, then open Artha Sahayak from your home screen. If neither option appears, try an updated Chrome browser.",
                      hi: "Install या Add की पुष्टि करें, फिर होम स्क्रीन से अर्थ सहायक खोलें। कोई विकल्प न दिखे तो अपडेट किया हुआ Chrome आज़माएँ।",
                      bn: "Install বা Add নিশ্চিত করুন, তারপর হোম স্ক্রিন থেকে অর্থ সহায়ক খুলুন। কোনো বিকল্প না দেখালে আপডেট করা Chrome ব্যবহার করুন।",
                    },
                    lang,
                  ),
                ]
            ).map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </DialogContent>
      </Dialog>
    </section>
  );
}
