import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResponseGetSessionShareSessionsSessionIdShareGet = {
  id?: string;
  shareToken?: string;
  sessionId?: string;
  isActive?: boolean;
  viewCount?: number;
  createdAt?: Date;
  shareUrl?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const responseGetSessionShareSessionsSessionIdShareGetSchema: Schema<ResponseGetSessionShareSessionsSessionIdShareGet> =
  s.object<ResponseGetSessionShareSessionsSessionIdShareGet>(
    {
      id: s.optional(s.string()),
      shareToken: s.optional(s.string()),
      sessionId: s.optional(s.string()),
      isActive: s.optional(s.boolean()),
      viewCount: s.optional(s.int()),
      createdAt: s.optional(s.dateTime()),
      shareUrl: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
