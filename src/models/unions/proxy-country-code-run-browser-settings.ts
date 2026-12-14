import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { proxyCountryCodeSchema, type ProxyCountryCode } from "../proxy-country-code.js";

/**
 * ISO country code to proxy the browser through. Defaults to US. Pass null to run without a proxy.
 */
export type ProxyCountryCodeRunBrowserSettings = ProxyCountryCode;

export const proxyCountryCodeRunBrowserSettingsSchema: Schema<ProxyCountryCodeRunBrowserSettings> =
  s.of<ProxyCountryCodeRunBrowserSettings>(s.union([s.lazy(() => proxyCountryCodeSchema)]));
