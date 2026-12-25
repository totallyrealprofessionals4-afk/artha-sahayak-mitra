import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowDown, ArrowLeft, ArrowUp, Plus, RotateCcw, Trash2 } from "lucide-react";
import { useState } from "react";
import { LessonIcon } from "@/components/LessonIcon";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  LESSON_ICONS,
  resetLessons,
  saveLessons,
  type Lesson,
  type LessonIconName,
} from "@/lib/lessons";
import { useLessons } from "@/lib/use-lessons";

export const Route = createFileRoute("/admin/content")({
  head: () => ({
    meta: [
      { title: "Workshop Content Editor — Artha Sahayak" },
      {
        name: "description",
        content: "Private on-device editor for Artha Sahayak workshop cycles.",
      },
      { property: "og:title", content: "Workshop Content Editor — Artha Sahayak" },
      {
        property: "og:description",
        content: "Private on-device editor for workshop cycle content.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: ContentAdminPage,
});

const LANGUAGES = [
  { id: "en", label: "English" },
  { id: "hi", label: "Hindi" },
  { id: "bn", label: "Bengali" },
] as const;

// SECURITY: This unlisted editor needs real authentication before its URL is shared publicly.
function ContentAdminPage() {
  const storedLessons = useLessons();
  const [selectedId, setSelectedId] = useState(storedLessons[0]?.id ?? "");
  const [language, setLanguage] = useState<"en" | "hi" | "bn">("en");
  const selected = storedLessons.find((lesson) => lesson.id === selectedId) ?? storedLessons[0];

  const commit = (next: Lesson[]) => saveLessons(next);
  const update = (change: Partial<Lesson>) => {
    if (!selected) return;
    commit(
      storedLessons.map((lesson) =>
        lesson.id === selected.id ? { ...lesson, ...change } : lesson,
      ),
    );
  };
  const updateLanguage = (field: "title" | "summary", value: string) => {
    if (!selected) return;
    update({ [field]: { ...selected[field], [language]: value } });
  };
  const updateScreens = (value: string) => {
    if (!selected) return;
    update({
      body: {
        ...selected.body,
        [language]: value
          .split("\n")
          .map((screen) => screen.trim())
          .filter(Boolean),
      },
    });
  };
  const move = (direction: -1 | 1) => {
    if (!selected) return;
    const index = storedLessons.findIndex((lesson) => lesson.id === selected.id);
    const target = index + direction;
    if (target < 0 || target >= storedLessons.length) return;
    const next = [...storedLessons];
    [next[index], next[target]] = [next[target] as Lesson, next[index] as Lesson];
    commit(next);
  };
  const add = () => {
    const id = `cycle-${Date.now()}`;
    const lesson: Lesson = {
      id,
      orderIndex: storedLessons.length,
      emoji: "",
      icon: "savings",
      title: { en: "New workshop", hi: "", bn: "" },
      summary: { en: "Add a short summary.", hi: "", bn: "" },
      body: { en: ["Add the first lesson screen."], hi: [], bn: [] },
    };
    commit([...storedLessons, lesson]);
    setSelectedId(id);
  };
  const remove = () => {
    if (!selected || storedLessons.length === 1) return;
    const next = storedLessons.filter((lesson) => lesson.id !== selected.id);
    commit(next);
    setSelectedId(next[0]?.id ?? "");
  };

  return (
    <main className="min-h-screen bg-background px-4 py-6 text-foreground sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Button asChild variant="ghost" className="mb-4 px-0">
          <Link to="/">
            <ArrowLeft /> Back to app
          </Link>
        </Button>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
          <div>
            <p className="text-sm font-bold uppercase text-primary">Unlisted editor</p>
            <h1 className="font-display text-3xl font-bold">Workshop content</h1>
            <p className="mt-1 text-muted-foreground">Changes save immediately on this device.</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={() => {
                resetLessons();
                setSelectedId("saving");
              }}
            >
              <RotateCcw /> Reset
            </Button>
            <Button onClick={add}>
              <Plus /> Add cycle
            </Button>
          </div>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="space-y-2">
            {storedLessons.map((lesson, index) => (
              <Button
                key={lesson.id}
                variant={lesson.id === selected?.id ? "secondary" : "outline"}
                onClick={() => setSelectedId(lesson.id)}
                className="h-auto w-full justify-start whitespace-normal py-3 text-left"
              >
                <LessonIcon icon={lesson.icon} className="size-5 shrink-0" />
                <span>
                  <span className="block text-xs text-muted-foreground">Cycle {index + 1}</span>
                  {lesson.title.en || "Untitled workshop"}
                </span>
              </Button>
            ))}
          </aside>

          {selected && (
            <section className="space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => move(-1)}
                  disabled={selected.orderIndex === 0}
                  aria-label="Move cycle up"
                >
                  <ArrowUp />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => move(1)}
                  disabled={selected.orderIndex === storedLessons.length - 1}
                  aria-label="Move cycle down"
                >
                  <ArrowDown />
                </Button>
                <span className="mr-auto text-sm text-muted-foreground">
                  Position {selected.orderIndex + 1} of {storedLessons.length}
                </span>
                <Button
                  variant="destructive"
                  onClick={remove}
                  disabled={storedLessons.length === 1}
                >
                  <Trash2 /> Delete
                </Button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-semibold">
                  Internal ID
                  <Input value={selected.id} disabled />
                </label>
                <label className="grid gap-2 text-sm font-semibold">
                  Icon
                  <Select
                    value={selected.icon ?? "savings"}
                    onValueChange={(value) => update({ icon: value as LessonIconName })}
                  >
                    <SelectTrigger className="h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {LESSON_ICONS.map((icon) => (
                        <SelectItem key={icon} value={icon}>
                          {icon}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </label>
              </div>

              <div
                className="flex gap-2 border-b border-border pb-3"
                role="tablist"
                aria-label="Content language"
              >
                {LANGUAGES.map((item) => (
                  <Button
                    key={item.id}
                    role="tab"
                    aria-selected={language === item.id}
                    variant={language === item.id ? "secondary" : "ghost"}
                    onClick={() => setLanguage(item.id)}
                  >
                    {item.label}
                  </Button>
                ))}
              </div>

              <div className="grid gap-5">
                <label className="grid gap-2 text-sm font-semibold">
                  Title
                  <Input
                    value={selected.title[language] ?? ""}
                    onChange={(event) => updateLanguage("title", event.target.value)}
                    placeholder={
                      language === "en" ? "Workshop title" : "Leave blank to use English"
                    }
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold">
                  One-line summary
                  <Textarea
                    value={selected.summary[language] ?? ""}
                    onChange={(event) => updateLanguage("summary", event.target.value)}
                    placeholder={
                      language === "en"
                        ? "What this workshop teaches"
                        : "Leave blank to use English"
                    }
                  />
                </label>
                <label className="grid gap-2 text-sm font-semibold">
                  Module screens{" "}
                  <span className="font-normal text-muted-foreground">
                    One screen per line. Blank translations use the English screens.
                  </span>
                  <Textarea
                    className="min-h-56"
                    value={(selected.body[language] ?? []).join("\n")}
                    onChange={(event) => updateScreens(event.target.value)}
                    placeholder="One short lesson screen per line"
                  />
                </label>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
