import { queryOptions } from "@tanstack/react-query";
import { getStorefront } from "./catalogue.functions";

export const storefrontQueryOptions = () =>
  queryOptions({
    queryKey: ["storefront"],
    queryFn: () => getStorefront(),
    staleTime: 60_000,
  });
