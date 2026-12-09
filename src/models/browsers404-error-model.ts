import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Browsers404ErrorModel = {
  /** @default "Profile not found" */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsers404ErrorModelSchema: Schema<Browsers404ErrorModel> = s.object<Browsers404ErrorModel>(
  {
    detail: s.defaulted(s.string(), "Profile not found"),
  },
  { additionalProperties: s.json() },
);
