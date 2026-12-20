import { afterEach, describe, expect, it, vi } from "vitest";
import { readDataMartBalance, readDataMartOrder, readDataMartPackages } from "@/lib/datamart.server";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

function connectedFetch(body: unknown, status = 200) {
  vi.stubEnv("LOVABLE_API_KEY", "test-app-credential");
  vi.stubEnv("UDC_DATAMART_GHANA_API_KEY", "test-connection-credential");
  const mock = vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", mock);
  return mock;
}

describe("DataMart server connection", () => {
  it("reads network packages through the connector, never directly from the supplier", async () => {
    const mock = connectedFetch({ status: "success", data: {
      YELLO: [{ capacity: 1, mb: 1024, network: "YELLO", price: 4 }], TELECEL: [], AT_PREMIUM: [],
    } });
    const packages = await readDataMartPackages("YELLO");
    expect(packages.YELLO).toHaveLength(1);
    expect(mock).toHaveBeenCalledWith(
      "https://connector-gateway.lovable.dev/udc_datamart_ghana/data-packages?network=YELLO",
      expect.objectContaining({ method: "GET", cache: "no-store" }),
    );
  });

  it("fails without credentials before sending any request", async () => {
    vi.stubEnv("LOVABLE_API_KEY", "");
    vi.stubEnv("UDC_DATAMART_GHANA_API_KEY", "");
    const mock = vi.fn();
    vi.stubGlobal("fetch", mock);
    await expect(readDataMartPackages()).rejects.toThrow("DataMart is not connected.");
    expect(mock).not.toHaveBeenCalled();
  });

  it("keeps supplier account identity out of the balance result", async () => {
    connectedFetch({ status: "success", data: { balance: 10, currency: "GHS", user: { email: "private@example.com" } } });
    expect(await readDataMartBalance()).toEqual({ balance: 10, currency: "GHS" });
  });

  it("encodes order references as one path segment", async () => {
    const mock = connectedFetch({ status: "success", data: {
      reference: "A/B", orderStatus: "waiting", phoneNumber: "0551234567", network: "YELLO", capacity: 1, price: 4,
    } });
    expect((await readDataMartOrder("A/B")).orderStatus).toBe("waiting");
    expect(mock.mock.calls[0]?.[0]).toBe("https://connector-gateway.lovable.dev/udc_datamart_ghana/order-status/A%2FB");
  });

  it("does not expose upstream error bodies or private data", async () => {
    connectedFetch({ message: "private supplier account detail" }, 403);
    await expect(readDataMartPackages()).rejects.toThrow("DataMart request failed (HTTP 403).");
  });

  it("rejects supplier failures inside successful HTTP responses", async () => {
    connectedFetch({ status: "error", message: "Unavailable" });
    await expect(readDataMartPackages()).rejects.toThrow();
  });
});