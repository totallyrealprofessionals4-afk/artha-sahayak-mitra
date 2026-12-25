import { useEffect, useState } from "react";
import { CONTENT_UPDATED_EVENT, LESSONS, readLessons } from "./lessons";

export function useLessons() {
  const [lessons, setLessons] = useState(LESSONS);

  useEffect(() => {
    const refresh = () => setLessons(readLessons());
    refresh();
    window.addEventListener(CONTENT_UPDATED_EVENT, refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener(CONTENT_UPDATED_EVENT, refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);

  return lessons;
}
