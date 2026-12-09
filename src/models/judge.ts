import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Judge = {
  context?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const judgeProperties: s.Shape<Judge> = {
  context: s.optional(s.string()),
};

export const judgeInternalSchema: Schema<Judge> = s.object<Judge>(judgeProperties, {
  additionalProperties: s.json(),
});

export const judgeSchema: Schema<Judge> = s.lazySchema(() =>
  s.object<Judge>(
    {
      ...judgeProperties,
      context: s.optional(s.string().check(s.maxLength(10000))),
    },
    { additionalProperties: s.json() },
  ),
);
