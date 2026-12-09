import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  detailApiKeySpendLimitErrorSchema,
  type DetailApiKeySpendLimitError,
} from "./unions/detail-api-key-spend-limit-error.js";

export type Runs402ErrorCreateRunRunsPost = {
  detail: DetailApiKeySpendLimitError;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runs402ErrorCreateRunRunsPostSchema: Schema<Runs402ErrorCreateRunRunsPost> =
  s.object<Runs402ErrorCreateRunRunsPost>(
    {
      detail: detailApiKeySpendLimitErrorSchema,
    },
    { additionalProperties: s.json() },
  );
