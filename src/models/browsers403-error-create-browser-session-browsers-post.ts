import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Browsers403ErrorCreateBrowserSessionBrowsersPost = {
  /** @default "Maximum session timeout is 4 hours (240 minutes)." */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsers403ErrorCreateBrowserSessionBrowsersPostSchema: Schema<Browsers403ErrorCreateBrowserSessionBrowsersPost> =
  s.object<Browsers403ErrorCreateBrowserSessionBrowsersPost>(
    {
      detail: s.defaulted(s.string(), "Maximum session timeout is 4 hours (240 minutes)."),
    },
    { additionalProperties: s.json() },
  );
