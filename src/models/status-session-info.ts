import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const StatusSessionInfo = {
  Queued: "queued",
  Dispatching: "dispatching",
  Running: "running",
  Completed: "completed",
  Failed: "failed",
  Cancelled: "cancelled",
} as const;
export type StatusSessionInfo = (typeof StatusSessionInfo)[keyof typeof StatusSessionInfo] | (string & {});

export const statusSessionInfoSchema: EnumSchema<StatusSessionInfo> =
  s.enumOf<StatusSessionInfo>(StatusSessionInfo);
