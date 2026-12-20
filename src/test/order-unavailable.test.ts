import { describe, expect, it, vi } from "vitest";

vi.mock("@tanstack/react-start", () => ({
  createServerFn: () => ({
    inputValidator: () => ({
      handler: (callback: () => Promise<never>) => callback,
    }),
  }),
}));

import { createGuestOrder, submitSupportRequest, trackGuestOrder } from "@/lib/order.functions";

describe("Unfinished guest services fail closed", () => {
  it("does not claim checkout or payment success", async () => {
    await expect(createGuestOrder()).rejects.toThrow("No payment has been taken.");
  });

  it("does not fabricate tracking records", async () => {
    await expect(trackGuestOrder()).rejects.toThrow("Order tracking is not available yet.");
  });

  it("does not claim a support message was delivered", async () => {
    await expect(submitSupportRequest()).rejects.toThrow("Your message has not been sent.");
  });
});