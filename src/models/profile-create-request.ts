import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Request model for creating a new profile. */
export type ProfileCreateRequest = {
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

const profileCreateRequestProperties: s.Shape<ProfileCreateRequest> = {
  name: s.optional(s.string()),
  userId: s.optional(s.string()),
};

export const profileCreateRequestInternalSchema: Schema<ProfileCreateRequest> =
  s.object<ProfileCreateRequest>(profileCreateRequestProperties, { additionalProperties: s.json() });

export const profileCreateRequestSchema: Schema<ProfileCreateRequest> = s.lazySchema(() =>
  s.object<ProfileCreateRequest>(
    {
      ...profileCreateRequestProperties,
      name: s.optional(s.string().check(s.maxLength(100))),
      userId: s.optional(s.string().check(s.maxLength(255))),
    },
    { additionalProperties: s.json() },
  ),
);
