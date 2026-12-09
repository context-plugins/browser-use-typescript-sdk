import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Profiles404ErrorModel = {
  /**
   * @default "Too many concurrent active sessions. Please wait for one to finish, kill one, or
   * upgrade your plan."
   */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const profiles404ErrorModelSchema: Schema<Profiles404ErrorModel> = s.object<Profiles404ErrorModel>(
  {
    detail: s.defaulted(
      s.string(),
      "Too many concurrent active sessions. Please wait for one to finish, kill one, or upgrade your plan.",
    ),
  },
  { additionalProperties: s.json() },
);
