import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Custom proxy settings to use for the session. If not provided, our proxies will be used., Custom
 * proxy for the browser. Overrides proxyCountryCode. Never stored or inherited by follow-up runs;
 * pass it on each run that should use it.
 */
export type CustomProxy1 = {
  /** Host of the proxy. */
  host?: string;
  /** Port of the proxy. */
  port?: number;
  /** Username for proxy authentication. */
  username?: string;
  /** Password for proxy authentication. */
  password?: string;
  /**
   * Ignore TLS certificate errors. Enable this if your proxy uses a self-signed or untrusted
   * certificate (e.g. Burp Suite, corporate proxies).
   *
   * @default false
   */
  ignoreCertErrors?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const customProxy1Properties: s.Shape<CustomProxy1> = {
  host: s.optional(s.string()),
  port: s.optional(s.int()),
  username: s.optional(s.string()),
  password: s.optional(s.string()),
  ignoreCertErrors: s.defaulted(s.boolean(), false),
};

export const customProxy1InternalSchema: Schema<CustomProxy1> = s.object<CustomProxy1>(
  customProxy1Properties,
  { additionalProperties: s.json() },
);

export const customProxy1Schema: Schema<CustomProxy1> = s.lazySchema(() =>
  s.object<CustomProxy1>(
    {
      ...customProxy1Properties,
      host: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      port: s.optional(s.int().check(s.gte(1), s.lte(65535))),
      username: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
      password: s.optional(s.string().check(s.minLength(1), s.maxLength(255))),
    },
    { additionalProperties: s.json() },
  ),
);
