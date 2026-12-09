import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  inlineSecretSourceInternalSchema,
  inlineSecretSourceSchema,
  type InlineSecretSource,
} from "../inline-secret-source.js";
import {
  onePasswordSecretSourceInternalSchema,
  onePasswordSecretSourceSchema,
  type OnePasswordSecretSource,
} from "../one-password-secret-source.js";

export type Source = OnePasswordSecretSource | InlineSecretSource;

export const sourceInternalSchema: Schema<Source> = s.of<Source>(
  s.union([
    s.lazy(() => onePasswordSecretSourceInternalSchema),
    s.lazy(() => inlineSecretSourceInternalSchema),
  ]),
);

export const sourceSchema: Schema<Source> = s.lazySchema(() =>
  s.of<Source>(
    s.union([s.lazy(() => onePasswordSecretSourceSchema), s.lazy(() => inlineSecretSourceSchema)]),
  ),
);
