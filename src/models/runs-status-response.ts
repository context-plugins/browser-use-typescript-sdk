import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type RunsStatusResponse = {
  status: Status;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runsStatusResponseSchema: Schema<RunsStatusResponse> = s.object<RunsStatusResponse>(
  {
    status: statusSchema,
  },
  { additionalProperties: s.json() },
);
