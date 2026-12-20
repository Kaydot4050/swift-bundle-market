import { createServerFn } from "@tanstack/react-start";
import { guestOrderSchema, supportSchema, trackOrderSchema } from "./validation";

export const createGuestOrder = createServerFn({ method: "POST" })
  .inputValidator((data) => guestOrderSchema.parse(data))
  .handler(async () => {
    // Fail closed until the order service and payment connection are ready.
    throw new Error("Checkout is not available yet. No payment has been taken.");
  });

export const trackGuestOrder = createServerFn({ method: "GET" })
  .inputValidator((data) => trackOrderSchema.parse(data))
  .handler(async () => {
    throw new Error("Order tracking is not available yet.");
  });

export const submitSupportRequest = createServerFn({ method: "POST" })
  .inputValidator((data) => supportSchema.parse(data))
  .handler(async () => {
    throw new Error("Support requests are not available yet. Your message has not been sent.");
  });
