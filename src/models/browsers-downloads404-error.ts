import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowsersDownloads404Error = {
  /** @default "Session not found" */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsersDownloads404ErrorSchema: Schema<BrowsersDownloads404Error> =
  s.object<BrowsersDownloads404Error>(
    {
      detail: s.defaulted(s.string(), "Session not found"),
    },
    { additionalProperties: s.json() },
  );
