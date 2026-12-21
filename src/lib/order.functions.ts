import { createServerFn } from "@tanstack/react-start";
import { guestOrderSchema, supportSchema, trackOrderSchema } from "./validation";

export const createGuestOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => guestOrderSchema.parse(data))
  .handler(async () => {
    // Fail closed until a verified payment provider is connected.
    throw new Error("Online payment is not available yet. Your order was not placed and no payment was taken.");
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
    const { createSupportSubmission } = await import("./order.server");
    return createSupportSubmission(data);
  });
