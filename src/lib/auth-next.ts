// Where a sign-in should return the person afterwards. Only an in-app path
// counts, so a shared link can never send someone off to another site.
export function safeNext(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  if (!value.startsWith("/")) return undefined;
  if (value.startsWith("//")) return undefined;
  if (value.toLowerCase().startsWith("/\\")) return undefined;
  return value;
}
