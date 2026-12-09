import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Detail = {
  /** @default "api_key_monthly_spend_limit_reached" */
  code?: string;
  message?: string;
  cap?: number;
  spent?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const detailSchema: Schema<Detail> = s.object<Detail>(
  {
    code: s.defaulted(s.string(), "api_key_monthly_spend_limit_reached"),
    message: s.optional(s.string()),
    cap: s.optional(s.float64()),
    spent: s.optional(s.float64()),
  },
  { additionalProperties: s.json() },
);
