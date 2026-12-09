import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request model for updating a profile. */
export type ProfileUpdateRequest = {
  /** Optional name for the profile */
  name?: string;
  /**
   * Your internal user identifier for this profile. Use this to associate a profile with a user in
   * your system.
   */
  userId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const profileUpdateRequestProperties: s.Shape<ProfileUpdateRequest> = {
  name: s.optional(s.string()),
  userId: s.optional(s.string()),
};

export const profileUpdateRequestInternalSchema: Schema<ProfileUpdateRequest> =
  s.object<ProfileUpdateRequest>(profileUpdateRequestProperties, { additionalProperties: s.json() });

export const profileUpdateRequestSchema: Schema<ProfileUpdateRequest> = s.lazySchema(() =>
  s.object<ProfileUpdateRequest>(
    {
      ...profileUpdateRequestProperties,
      name: s.optional(s.string().check(s.maxLength(100))),
      userId: s.optional(s.string().check(s.maxLength(255))),
    },
    { additionalProperties: s.json() },
  ),
);
