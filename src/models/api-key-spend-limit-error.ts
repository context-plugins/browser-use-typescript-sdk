import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailApiKeySpendLimitErrorSchema,
  type DetailApiKeySpendLimitError,
} from "./unions/detail-api-key-spend-limit-error.js";

/** FastAPI wraps endpoint errors in a top-level ``detail`` field. */
export type ApiKeySpendLimitError = {
  detail: DetailApiKeySpendLimitError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiKeySpendLimitErrorSchema: Schema<ApiKeySpendLimitError> = s.object<ApiKeySpendLimitError>(
  {
    detail: detailApiKeySpendLimitErrorSchema,
  },
  { additionalProperties: s.json() },
);
