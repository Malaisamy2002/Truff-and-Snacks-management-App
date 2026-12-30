import { afterEach, expect, it } from "vitest";
import * as p from "./permissions";

afterEach(() => p.setRole(null));

it("blocks owner actions and tabs for staff only", () => {
  const action = p.ownerOnly(() => "done");
  p.setRole("staff");
  expect(action).toThrow("Only the Owner");
  expect(p.staffMayOpenTab("reports")).toBe(false);
  expect(p.staffMayOpenTab("turf")).toBe(true);
  p.setRole("owner");
  expect(action()).toBe("done");
});
