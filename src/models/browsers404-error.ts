import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Browsers404Error = {
  /** @default "Profile not found" */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsers404ErrorSchema: Schema<Browsers404Error> = s.object<Browsers404Error>(
  {
    detail: s.defaulted(s.string(), "Profile not found"),
  },
  { additionalProperties: s.json() },
);
