import { queryOptions, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { listApplySchemes } from "./apply.functions";
import { BUNDLED_GUIDES, buildCatalog } from "./catalog";

/** Shows the bundled list at once and refreshes it in the background. */
export const applySchemesQuery = queryOptions({
  queryKey: ["apply-schemes"],
  queryFn: () => listApplySchemes(),
  staleTime: 5 * 60_000,
  gcTime: Infinity,
  initialData: BUNDLED_GUIDES,
  initialDataUpdatedAt: 0,
  retry: 1,
});

export function useCatalog() {
  const q = useQuery(applySchemesQuery);
  const list = useMemo(() => buildCatalog(q.data), [q.data]);
  return { list, offlineCopy: q.isError };
}
