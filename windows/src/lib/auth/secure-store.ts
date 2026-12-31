import { isAndroid, isDesktop } from "../desktop";
import type { SecretStore } from "./vault";

/**
 * The OS credential store. Unlike `secureGet`, a failed read throws, so a
 * temporary error is never mistaken for a missing key.
 */
export const secretStore: SecretStore = {
  async get(name) {
    const { invoke } = await import("@tauri-apps/api/core");
    if (isAndroid()) {
      const out = await invoke<{ value: string | null }>(
        "plugin:android-save|secure_get",
        {
          payload: { key: name },
        },
      );
      return out?.value ?? null;
    }
    if (!isDesktop()) throw new Error("Secure storage is not available.");
    return (
      (await invoke<string | null>("keyring_get_token", { account: name })) ??
      null
    );
  },
  async set(name, value) {
    const { invoke } = await import("@tauri-apps/api/core");
    if (isAndroid())
      await invoke("plugin:android-save|secure_set", {
        payload: { key: name, value },
      });
    else if (isDesktop())
      await invoke("keyring_set_token", { account: name, token: value });
    else throw new Error("Secure storage is not available.");
  },
};
