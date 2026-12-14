import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { customProxyInternalSchema, customProxySchema, type CustomProxy } from "../custom-proxy.js";

/**
 * Custom proxy for the browser. Overrides proxyCountryCode. Never stored or inherited by follow-up
 * runs; pass it on each run that should use it.
 */
export type CustomProxyRunBrowserSettings = CustomProxy;

export const customProxyRunBrowserSettingsInternalSchema: Schema<CustomProxyRunBrowserSettings> =
  s.of<CustomProxyRunBrowserSettings>(s.union([s.lazy(() => customProxyInternalSchema)]));

export const customProxyRunBrowserSettingsSchema: Schema<CustomProxyRunBrowserSettings> = s.lazySchema(() =>
  s.of<CustomProxyRunBrowserSettings>(s.union([s.lazy(() => customProxySchema)])),
);
