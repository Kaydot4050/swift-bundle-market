import { createServerFn } from "@tanstack/react-start";
import { guestOrderSchema, supportSchema, trackOrderSchema } from "./validation";

export const createGuestOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => guestOrderSchema.parse(data))
  .handler(async ({ data }) => {
    const { placeGuestOrder } = await import("./order.server");
    return placeGuestOrder(data);
  });

export const trackGuestOrder = createServerFn({ method: "GET" })
  .inputValidator((data) => trackOrderSchema.parse(data))
  .handler(async ({ data }) => {
    const { findGuestOrder } = await import("./order.server");
    return findGuestOrder(data);
  });

export const submitSupportRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => supportSchema.parse(data))
  .handler(async ({ data }) => {
    const { submitSupport } = await import("./order.server");
    return submitSupport(data);
  });
