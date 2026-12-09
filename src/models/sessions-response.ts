import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { sessionInfoSchema, type SessionInfo } from "./session-info.js";

export type SessionsResponse = {
  sessions: SessionInfo[];
  nextCursor?: string;
  /** @default false */
  hasMore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsResponseSchema: Schema<SessionsResponse> = s.object<SessionsResponse>(
  {
    sessions: s.array(s.lazy(() => sessionInfoSchema)),
    nextCursor: s.optional(s.string()),
    hasMore: s.defaulted(s.boolean(), false),
  },
  { additionalProperties: s.json() },
);
