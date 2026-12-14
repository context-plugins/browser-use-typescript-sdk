import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { proxyCountryCodeSchema, type ProxyCountryCode } from "../proxy-country-code.js";

/** Country code for proxy location. Defaults to US. Set to null to disable proxy. */
export type ProxyCountryCodeCreateBrowserSessionRequest = ProxyCountryCode;

export const proxyCountryCodeCreateBrowserSessionRequestSchema: Schema<ProxyCountryCodeCreateBrowserSessionRequest> =
  s.of<ProxyCountryCodeCreateBrowserSessionRequest>(s.union([s.lazy(() => proxyCountryCodeSchema)]));
