import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { mode1Schema, type Mode1 } from "./mode1.js";

/** The project's active Stripe Link connection, if any. */
export type StripeLinkStatusResponse = {
  isConnected: boolean;
  connectionId?: string;
  linkEmail?: string;
  mode?: Mode1;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const stripeLinkStatusResponseSchema: Schema<StripeLinkStatusResponse> =
  s.object<StripeLinkStatusResponse>(
    {
      isConnected: s.boolean(),
      connectionId: s.optional(s.string()),
      linkEmail: s.optional(s.string()),
      mode: s.optional(s.lazy(() => mode1Schema)),
    },
    { additionalProperties: s.json() },
  );
