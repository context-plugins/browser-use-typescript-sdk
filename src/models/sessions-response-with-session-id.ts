import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type SessionsResponseWithSessionId = {
  sessionId: string;
  workspaceId: string;
  latestRunId: string;
  task: string;
  title: string;
  status: Status;
  createdAt: Date;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsResponseWithSessionIdSchema: Schema<SessionsResponseWithSessionId> =
  s.object<SessionsResponseWithSessionId>(
    {
      sessionId: s.string(),
      workspaceId: s.string(),
      latestRunId: s.string(),
      task: s.string(),
      title: s.string(),
      status: statusSchema,
      createdAt: s.dateTime(),
      updatedAt: s.dateTime(),
    },
    { additionalProperties: s.json() },
  );
