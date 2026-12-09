import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionsCostResponse = {
  sessionId: string;
  numRuns: number;
  llmCostUsd: string;
  searchCostUsd: string;
  browserCostUsd: string;
  proxyCostUsd: string;
  proxyUsedMb: string;
  totalCostUsd: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsCostResponseSchema: Schema<SessionsCostResponse> = s.object<SessionsCostResponse>(
  {
    sessionId: s.string(),
    numRuns: s.int(),
    llmCostUsd: s.string(),
    searchCostUsd: s.string(),
    browserCostUsd: s.string(),
    proxyCostUsd: s.string(),
    proxyUsedMb: s.string(),
    totalCostUsd: s.string(),
  },
  { additionalProperties: s.json() },
);
