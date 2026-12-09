import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Profiles402Error = {
  /**
   * @default "Too many concurrent active sessions. Please wait for one to finish, kill one, or
   * upgrade your plan."
   */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profiles402ErrorSchema: Schema<Profiles402Error> = s.object<Profiles402Error>(
  {
    detail: s.defaulted(
      s.string(),
      "Too many concurrent active sessions. Please wait for one to finish, kill one, or upgrade your plan.",
    ),
  },
  { additionalProperties: s.json() },
);
