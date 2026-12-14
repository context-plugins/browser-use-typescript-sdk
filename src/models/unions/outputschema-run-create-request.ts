import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/** Optional JSON Schema for the final output (API runs only). */
export type OutputschemaRunCreateRequest = Record<string, unknown>;

export const outputschemaRunCreateRequestSchema: Schema<OutputschemaRunCreateRequest> =
  s.of<OutputschemaRunCreateRequest>(s.union([s.record(s.string(), s.unknown())]));
