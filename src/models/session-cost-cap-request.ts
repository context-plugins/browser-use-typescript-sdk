import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { maxCostUsdInternalSchema, maxCostUsdSchema, type MaxCostUsd } from "./unions/max-cost-usd.js";

/** Set the maximum spend for the active run in a session. */
export type SessionCostCapRequest = {
  maxCostUsd: MaxCostUsd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sessionCostCapRequestProperties: s.Shape<SessionCostCapRequest> = {
  maxCostUsd: maxCostUsdInternalSchema,
};

export const sessionCostCapRequestInternalSchema: Schema<SessionCostCapRequest> =
  s.object<SessionCostCapRequest>(sessionCostCapRequestProperties, { additionalProperties: s.json() });

export const sessionCostCapRequestSchema: Schema<SessionCostCapRequest> = s.lazySchema(() =>
  s.object<SessionCostCapRequest>(
    {
      ...sessionCostCapRequestProperties,
      maxCostUsd: maxCostUsdSchema,
    },
    { additionalProperties: s.json() },
  ),
);
