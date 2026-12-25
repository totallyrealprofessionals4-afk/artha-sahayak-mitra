import { Landmark, LockKeyhole, PiggyBank, ShieldCheck, Smartphone } from "lucide-react";
import type { LessonIconName } from "@/lib/lessons";

export function LessonIcon({
  icon,
  className,
}: {
  icon: LessonIconName | undefined;
  className?: string;
}) {
  if (icon === "phone") return <Smartphone className={className} />;
  if (icon === "shield") return <ShieldCheck className={className} />;
  if (icon === "lock") return <LockKeyhole className={className} />;
  if (icon === "landmark") return <Landmark className={className} />;
  return <PiggyBank className={className} />;
}
