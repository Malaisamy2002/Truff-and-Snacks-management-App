// @vitest-environment jsdom
import "fake-indexeddb/auto";
import { act } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { expect, it, vi } from "vitest";
import { useTurfRates } from "./ops";

(
  globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
).IS_REACT_ACT_ENVIRONMENT = true;

// The app treats data as fresh for a minute; an empty cache must not count.
it("creates the default rates the first time they are asked for", async () => {
  let names: string[] = [];
  function Probe() {
    names = (useTurfRates().data ?? []).map((r) => r.slot_name);
    return null;
  }
  const client = new QueryClient({
    defaultOptions: { queries: { staleTime: 60_000 } },
  });
  const root = createRoot(document.createElement("div"));
  act(() =>
    root.render(
      <QueryClientProvider client={client}>
        <Probe />
      </QueryClientProvider>,
    ),
  );
  await vi.waitFor(async () => {
    await act(async () => {});
    expect(names).toContain("Weekdays");
  });
  act(() => root.unmount());
});
