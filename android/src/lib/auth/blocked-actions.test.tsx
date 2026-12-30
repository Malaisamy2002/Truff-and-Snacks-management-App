// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { afterEach, describe, expect, it } from "vitest";
import * as ops from "@/lib/ops";
import * as data from "@/lib/data";
import { db } from "@/lib/localdb";
import { setRole } from "./permissions";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;
afterEach(() => setRole(null));

/** Runs one mutation hook the way a screen would. */
async function mutate(useHook: () => unknown, input: unknown) {
  let api!: { mutateAsync: (v: unknown) => Promise<unknown> };
  function Probe() {
    api = useHook() as typeof api;
    return null;
  }
  const root = createRoot(document.createElement("div"));
  act(() =>
    root.render(
      <QueryClientProvider client={new QueryClient()}>
        <Probe />
      </QueryClientProvider>,
    ),
  );
  try {
    return await api.mutateAsync(input);
  } finally {
    act(() => root.unmount());
  }
}

describe("actions blocked for Staff", () => {
  it.each([
    ["delete booking", ops.useDeleteTurfBooking, "x"],
    ["delete sale", ops.useDeleteSnackSale, "x"],
    ["delete bill", data.useDeleteBill, "x"],
    ["stock take", ops.useSaveStockTake, []],
    [
      "change sale payment",
      ops.useUpdateSnackSale,
      { id: "x", payment_mode: "UPI" },
    ],
  ])("%s", async (_name, hook, input) => {
    setRole("staff");
    await expect(mutate(hook as () => unknown, input)).rejects.toThrow("Owner");
  });

  it("lets Staff take money on a bill but not take it back", async () => {
    await db.bills.put({
      id: "b1",
      status: "partial",
      total: 500,
      amount_paid: 300,
      payment_mode: "Cash",
    } as never);
    setRole("staff");
    const change = (input: object) =>
      data.updateBillStatus({ id: "b1", ...input } as never);
    await expect(
      change({ status: "partial", amount_paid: 100 }),
    ).rejects.toThrow("Owner");
    await expect(
      change({ status: "partial", amount_paid: 300, payment_mode: "UPI" }),
    ).rejects.toThrow("Owner");
    await expect(
      change({ status: "partial", amount_paid: 400 }),
    ).resolves.toBeUndefined();
  });

  it("mark a bill unpaid", async () => {
    setRole("staff");
    await expect(
      data.updateBillStatus({ id: "x", status: "unpaid" } as never),
    ).rejects.toThrow("Owner");
  });
});
