import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * Rename a session. Null clears the user-set name, so the UI falls back to the session's opening
 * task.
 */
export type SessionUpdateRequest = {
  title?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const sessionUpdateRequestProperties: s.Shape<SessionUpdateRequest> = {
  title: s.optional(s.string()),
};

export const sessionUpdateRequestInternalSchema: Schema<SessionUpdateRequest> =
  s.object<SessionUpdateRequest>(sessionUpdateRequestProperties, { additionalProperties: s.json() });

export const sessionUpdateRequestSchema: Schema<SessionUpdateRequest> = s.lazySchema(() =>
  s.object<SessionUpdateRequest>(
    {
      ...sessionUpdateRequestProperties,
      title: s.optional(s.string().check(s.maxLength(255))),
    },
    { additionalProperties: s.json() },
  ),
);
