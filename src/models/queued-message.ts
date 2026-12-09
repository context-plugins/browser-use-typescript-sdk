import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";
import { status1Schema, type Status1 } from "./status1.js";

/** One message on a session's queue (a v4_session_input row). */
export type QueuedMessage = {
  id: number;
  sessionId: string;
  runId: string;
  mode: Mode;
  status: Status1;
  text: string;
  attachedFileIds?: string[];
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const queuedMessageSchema: Schema<QueuedMessage> = s.object<QueuedMessage>(
  {
    id: s.int(),
    sessionId: s.string(),
    runId: s.string(),
    mode: modeSchema,
    status: status1Schema,
    text: s.string(),
    attachedFileIds: s.optional(s.array(s.string())),
    createdAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
