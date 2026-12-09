import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { locSchema, type Loc } from "./unions/loc.js";

export type ValidationErrorError = {
  loc: Loc[];
  msg: string;
  type: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const validationErrorErrorSchema: Schema<ValidationErrorError> = s.object<ValidationErrorError>(
  {
    loc: s.array(s.lazy(() => locSchema)),
    msg: s.string(),
    type: s.string(),
  },
  { additionalProperties: s.json() },
);
