import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Profiles402ErrorCreateProfileProfilesPost = {
  /**
   * @default "Too many concurrent active sessions. Please wait for one to finish, kill one, or
   * upgrade your plan."
   */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profiles402ErrorCreateProfileProfilesPostSchema: Schema<Profiles402ErrorCreateProfileProfilesPost> =
  s.object<Profiles402ErrorCreateProfileProfilesPost>(
    {
      detail: s.defaulted(
        s.string(),
        "Too many concurrent active sessions. Please wait for one to finish, kill one, or upgrade your plan.",
      ),
    },
    { additionalProperties: s.json() },
  );
