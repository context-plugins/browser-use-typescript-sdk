import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Browsers429ErrorCreateBrowserSessionBrowsersPost = {
  /**
   * @default "Too many concurrent active sessions. Please wait for one to finish, kill one, or
   * upgrade your plan."
   */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsers429ErrorCreateBrowserSessionBrowsersPostSchema: Schema<Browsers429ErrorCreateBrowserSessionBrowsersPost> =
  s.object<Browsers429ErrorCreateBrowserSessionBrowsersPost>(
    {
      detail: s.defaulted(
        s.string(),
        "Too many concurrent active sessions. Please wait for one to finish, kill one, or upgrade your plan.",
      ),
    },
    { additionalProperties: s.json() },
  );
