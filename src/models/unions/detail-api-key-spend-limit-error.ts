import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import { apiKeySpendLimitDetailSchema, type ApiKeySpendLimitDetail } from "../api-key-spend-limit-detail.js";

export type DetailApiKeySpendLimitError = string | ApiKeySpendLimitDetail;

export const detailApiKeySpendLimitErrorSchema: Schema<DetailApiKeySpendLimitError> =
  s.of<DetailApiKeySpendLimitError>(s.union([s.string(), s.lazy(() => apiKeySpendLimitDetailSchema)]));
