import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mode1Schema, type Mode1 } from "./mode1.js";

export type StripeLinkResponse = {
  isConnected: boolean;
  connectionId?: string;
  linkEmail?: string;
  mode?: Mode1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripeLinkResponseSchema: Schema<StripeLinkResponse> = s.object<StripeLinkResponse>(
  {
    isConnected: s.boolean(),
    connectionId: s.optional(s.string()),
    linkEmail: s.optional(s.string()),
    mode: s.optional(s.lazy(() => mode1Schema)),
  },
  { additionalProperties: s.json() },
);
