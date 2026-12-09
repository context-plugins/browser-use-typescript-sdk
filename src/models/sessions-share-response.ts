import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SessionsShareResponse = {
  id: string;
  shareToken: string;
  sessionId: string;
  isActive: boolean;
  viewCount: number;
  createdAt: Date;
  shareUrl: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sessionsShareResponseSchema: Schema<SessionsShareResponse> = s.object<SessionsShareResponse>(
  {
    id: s.string(),
    shareToken: s.string(),
    sessionId: s.string(),
    isActive: s.boolean(),
    viewCount: s.int(),
    createdAt: s.dateTime(),
    shareUrl: s.string(),
  },
  { additionalProperties: s.json() },
);
