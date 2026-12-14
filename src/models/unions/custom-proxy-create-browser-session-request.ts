import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { customProxyInternalSchema, customProxySchema, type CustomProxy } from "../custom-proxy.js";

/** Custom proxy settings to use for the session. If not provided, our proxies will be used. */
export type CustomProxyCreateBrowserSessionRequest = CustomProxy;

export const customProxyCreateBrowserSessionRequestInternalSchema: Schema<CustomProxyCreateBrowserSessionRequest> =
  s.of<CustomProxyCreateBrowserSessionRequest>(s.union([s.lazy(() => customProxyInternalSchema)]));

export const customProxyCreateBrowserSessionRequestSchema: Schema<CustomProxyCreateBrowserSessionRequest> =
  s.lazySchema(() =>
    s.of<CustomProxyCreateBrowserSessionRequest>(s.union([s.lazy(() => customProxySchema)])),
  );
