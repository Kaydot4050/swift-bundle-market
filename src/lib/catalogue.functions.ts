import { createServerFn } from "@tanstack/react-start";

export const getStorefront = createServerFn({ method: "GET" }).handler(async () => {
  const { readStorefront } = await import("./public-data.server");
  return readStorefront();
});
