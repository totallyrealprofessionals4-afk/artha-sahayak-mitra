import AsyncStorage from "@react-native-async-storage/async-storage";
import { act, fireEvent, screen, waitFor } from "@testing-library/react-native";
import { renderRouter } from "expo-router/testing-library";
import { DeviceEventEmitter } from "react-native";
import { GROUPS } from "@shared/age-groups";
import { copy } from "@shared/copy";
import { LESSONS } from "@shared/lessons";
import { getState, hydrate } from "~/lib/store";

jest.mock("expo-speech", () => ({ speak: jest.fn(), stop: jest.fn(async () => {}) }));
jest.mock("expo-crypto", () => ({ randomUUID: () => "44444444-4444-4444-8444-444444444444" }));
jest.mock("expo-network", () => ({ useNetworkState: () => ({ isConnected: true }) }));

const json = (body: unknown, status = 200) =>
  Promise.resolve({
    ok: status < 400,
    status,
    json: async () => body,
  }) as unknown as Promise<Response>;
const offline = () => Promise.reject(new Error("offline"));
const fetchMock = jest.fn<Promise<Response>, [string, RequestInit?]>();
beforeEach(async () => {
  await AsyncStorage.clear();
  fetchMock.mockReset().mockImplementation(offline);
  globalThis.fetch = fetchMock as unknown as typeof fetch;
});

async function open(url: string, saved: Record<string, unknown> = {}) {
  const all = { onboarded: true, appLang: "bn", ...saved };
  await AsyncStorage.multiSet(
    Object.entries(all).map(([k, v]) => ["artha." + k, JSON.stringify(v)] as [string, string]),
  );
  await hydrate();
  await renderRouter("./src/app", { initialUrl: url });
}
const bn = (key: Parameters<typeof copy>[0], v = {}) => copy(key, "bn", v);
const path = () => (screen as unknown as { getPathname: () => string }).getPathname();

describe("first use", () => {
  test("asks for a language, lets people keep their age to themselves, and then opens Home in that language", async () => {
    await open("/", { onboarded: false });
    await waitFor(() => expect(path()).toBe("/onboarding"));
    await fireEvent.press(screen.getByText("हिंदी"));
    await fireEvent.press(screen.getByText(GROUPS.unspecified.name.hi));
    await waitFor(() => expect(path()).toBe("/"));
    expect(screen.getByText(copy("homeTitle", "hi"))).toBeTruthy();
    expect(JSON.parse((await AsyncStorage.getItem("artha.appLang")) ?? "")).toBe("hi");
    expect(getState().age).toBe("unspecified");
  });
  test("an age group is remembered and changes the first lesson", async () => {
    await open("/", { onboarded: false });
    await waitFor(() => expect(path()).toBe("/onboarding"));
    await fireEvent.press(screen.getByText("বাংলা"));
    await fireEvent.press(
      screen.getByText(`${GROUPS["60-plus"].name.bn}, ${GROUPS["60-plus"].range.bn}`),
    );
    await waitFor(() => expect(path()).toBe("/"));
    expect(JSON.parse((await AsyncStorage.getItem("artha.age")) ?? "")).toBe("60-plus");
    expect(screen.getByText(LESSONS.find((l) => l.id === "payments")!.title.bn)).toBeTruthy();
  });
  test("is not shown again", async () => {
    await open("/");
    expect(path()).toBe("/");
  });
});

describe("lessons", () => {
  test("Android back goes to the previous page of a lesson, and finishing saves progress once", async () => {
    await open("/lesson/saving");
    const pages = LESSONS[0]!.body.bn;
    await fireEvent.press(screen.getByTestId("next-page"));
    expect(screen.getByText(pages[1]!)).toBeTruthy();
    await act(async () => {
      DeviceEventEmitter.emit("hardwareBackPress");
    });
    expect(screen.getByText(pages[0]!)).toBeTruthy();
    for (let i = 1; i < pages.length; i++) await fireEvent.press(screen.getByTestId("next-page"));
    await fireEvent.press(screen.getByTestId("finish-lesson"));
    expect(getState().lessons).toEqual(["saving"]);
    expect(JSON.parse((await AsyncStorage.getItem("artha.lessons")) ?? "")).toEqual(["saving"]);
  });
  test("an unknown lesson offers a way on", async () => {
    await open("/lesson/nope");
    expect(screen.getByText(bn("lessonMissing"))).toBeTruthy();
  });
});

describe("schemes", () => {
  test("work without internet, and say the copy may be old", async () => {
    await open("/schemes");
    expect(screen.getByText("অন্নপূর্ণা যোজনা (আগে লক্ষ্মীর ভান্ডার)")).toBeTruthy();
    await waitFor(() => expect(screen.getByText(bn("offlineCopy"))).toBeTruthy());
  });
  test("use the organisers' newer list when it arrives", async () => {
    const row = {
      ...getState().guides.rows[0]!,
      name: { en: "Renamed", hi: "नया नाम", bn: "নতুন নাম" },
      last_verified: "2099-01-01",
    };
    fetchMock.mockImplementation(() => json({ schemes: [row, { broken: true }] }));
    await open("/schemes");
    await waitFor(() => expect(screen.getByText("নতুন নাম")).toBeTruthy());
  });
  test("a checklist is saved and becomes the next step on Home", async () => {
    await open("/scheme/kanyashree");
    await fireEvent.press(screen.getAllByRole("checkbox")[0]!);
    expect(getState().preparations["kanyashree"]?.docs).toHaveLength(1);
    await hydrate();
    expect(getState().preparations["kanyashree"]?.docs).toHaveLength(1);
  });
  test("a receipt field refuses a card number", async () => {
    await open("/scheme/kanyashree");
    await fireEvent.changeText(screen.getByLabelText(bn("receiptNumber")), "4111 1111 1111 1111");
    await fireEvent.press(screen.getByTestId("submitted-kanyashree"));
    expect(screen.getByText(bn("sensitiveBlocked"))).toBeTruthy();
    expect(getState().preparations["kanyashree"]).toBeUndefined();
  });
});

describe("finder", () => {
  test("a 16-year-old student is pointed to Kanyashree", async () => {
    await open("/finder");
    await fireEvent.changeText(screen.getByLabelText(bn("ageHint")), "১৬");
    await fireEvent.press(screen.getByText(bn("next")));
    for (const k of ["woman", "yes", "yes", "no", "incUnder10", "yes"] as const)
      await fireEvent.press(screen.getByText(bn(k)));
    expect(screen.getByText(bn("resultsTitle"))).toBeTruthy();
    expect(screen.getByText("কন্যাশ্রী প্রকল্প")).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
  });
});

describe("workshops", () => {
  const session = {
    id: "11111111-1111-4111-8111-111111111111",
    title: "UPI class",
    starts_at: new Date(Date.now() + 864e5).toISOString(),
    venue: "Hall",
  };
  test("show an error with retry, then the dates", async () => {
    await open("/workshops");
    await waitFor(() => expect(screen.getByText(bn("datesError"))).toBeTruthy());
    fetchMock.mockImplementation(() => json({ sessions: [session] }));
    await fireEvent.press(screen.getByText(bn("retry")));
    await waitFor(() => expect(screen.getByText("UPI class")).toBeTruthy());
  });
  test("say so when no dates are announced", async () => {
    fetchMock.mockImplementation(() => json({ sessions: [] }));
    await open("/workshops");
    await waitFor(() => expect(screen.getByText(bn("noDates"))).toBeTruthy());
  });
  test("registration needs consent and keeps the answers if sending fails", async () => {
    fetchMock.mockImplementation((url) =>
      url.includes("/workshops") ? json({ sessions: [session] }) : offline(),
    );
    await open("/workshops");
    await fireEvent.press(await screen.findByText(bn("register")));
    await fireEvent.changeText(screen.getByLabelText(bn("name")), "Mina");
    await fireEvent.changeText(screen.getByLabelText(bn("email")), "mina@example.com");
    await fireEvent.press(screen.getByText(bn("register")));
    expect(screen.getByText(bn("registerInvalid"))).toBeTruthy();
    await fireEvent.press(screen.getByRole("checkbox"));
    await fireEvent.press(screen.getByText(bn("register")));
    await waitFor(() => expect(screen.getByText(bn("notSent"))).toBeTruthy());
    expect(screen.getByDisplayValue("Mina")).toBeTruthy();
    fetchMock.mockImplementation(() => json({ ok: true, reference: "REF-1" }));
    await fireEvent.press(screen.getByText(bn("register")));
    await waitFor(() => expect(screen.getByText(/REF-1/)).toBeTruthy());
  });
});

describe("optional help", () => {
  test("nothing is sent on opening, and an OTP never leaves the phone", async () => {
    await open("/help");
    await fireEvent.changeText(screen.getByLabelText(bn("helpPlaceholder")), "my OTP is 482910");
    await fireEvent.press(screen.getByTestId("send-question"));
    expect(screen.getByText(bn("sensitiveBlocked"))).toBeTruthy();
    expect(fetchMock).not.toHaveBeenCalled();
    expect(getState().questions).toHaveLength(0);
  });
});
