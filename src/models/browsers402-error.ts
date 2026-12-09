import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailApiKeySpendLimitErrorSchema,
  type DetailApiKeySpendLimitError,
} from "./unions/detail-api-key-spend-limit-error.js";

export type Browsers402Error = {
  detail: DetailApiKeySpendLimitError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsers402ErrorSchema: Schema<Browsers402Error> = s.object<Browsers402Error>(
  {
    detail: detailApiKeySpendLimitErrorSchema,
  },
  { additionalProperties: s.json() },
);
