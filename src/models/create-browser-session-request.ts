import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { customProxyInternalSchema, customProxySchema, type CustomProxy } from "./custom-proxy.js";
import { proxyCountryCodeSchema, type ProxyCountryCode } from "./proxy-country-code.js";

/** Request model for creating a browser session. */
export type CreateBrowserSessionRequest = {
  /** The ID of the profile to use for the session */
  profileId?: string;
  /** Country code for proxy location. Defaults to US. Set to null to disable proxy. */
  proxyCountryCode?: ProxyCountryCode;
  /**
   * Labels for this browser. Up to 10 key-value pairs. Filterable on the browsers list and in the
   * dashboard history.
   */
  metadata?: Record<string, string>;
  /**
   * The timeout for the session in minutes. All users can use up to 240 minutes (4 hours). Browser
   * sessions are charged $0.02/hour.
   *
   * @default 60
   */
  timeout?: number;
  /** Custom screen width in pixels for the browser. */
  browserScreenWidth?: number;
  /** Custom screen height in pixels for the browser. */
  browserScreenHeight?: number;
  /**
   * Whether to allow the browser to be resized during the session (not recommended since it reduces
   * stealthiness).
   *
   * @default false
   */
  allowResizing?: boolean;
  /**
   * Whether Chrome renders PDFs in a tab. Set to false to stop the in-tab render; the file is saved
   * to the session's download directory either way.
   *
   * @default true
   */
  pdfRendererEnabled?: boolean;
  /**
   * Whether the browser detects and solves CAPTCHAs on its own. Set to false to handle CAPTCHAs
   * yourself. Defaults to true.
   *
   * @default true
   */
  solveCaptchas?: boolean;
  /** Custom proxy settings to use for the session. If not provided, our proxies will be used. */
  customProxy?: CustomProxy;
  /** If True, enables session recording. Defaults to False. @default false */
  enableRecording?: boolean;
  /** Up to 3 ready extensions from POST /api/v4/extensions to install before the browser starts. */
  extensionIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const createBrowserSessionRequestProperties: s.Shape<CreateBrowserSessionRequest> = {
  profileId: s.optional(s.string()),
  proxyCountryCode: s.optional(s.lazy(() => proxyCountryCodeSchema)),
  metadata: s.optional(s.record(s.string(), s.string())),
  timeout: s.defaulted(s.int(), 60),
  browserScreenWidth: s.optional(s.int()),
  browserScreenHeight: s.optional(s.int()),
  allowResizing: s.defaulted(s.boolean(), false),
  pdfRendererEnabled: s.defaulted(s.boolean(), true),
  solveCaptchas: s.defaulted(s.boolean(), true),
  customProxy: s.optional(s.lazy(() => customProxyInternalSchema)),
  enableRecording: s.defaulted(s.boolean(), false),
  extensionIds: s.optional(s.array(s.string())),
};

export const createBrowserSessionRequestInternalSchema: Schema<CreateBrowserSessionRequest> =
  s.object<CreateBrowserSessionRequest>(createBrowserSessionRequestProperties, {
    additionalProperties: s.json(),
  });

export const createBrowserSessionRequestSchema: Schema<CreateBrowserSessionRequest> = s.lazySchema(() =>
  s.object<CreateBrowserSessionRequest>(
    {
      ...createBrowserSessionRequestProperties,
      browserScreenWidth: s.optional(s.int().check(s.gte(320), s.lte(6144))),
      browserScreenHeight: s.optional(s.int().check(s.gte(320), s.lte(3456))),
      customProxy: s.optional(s.lazy(() => customProxySchema)),
      extensionIds: s.optional(s.array(s.string()).check(s.maxLength(3))),
    },
    { additionalProperties: s.json() },
  ),
);
