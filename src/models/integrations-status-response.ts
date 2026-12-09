import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntegrationsStatusResponse = {
  provider: string;
  isConnected: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationsStatusResponseSchema: Schema<IntegrationsStatusResponse> =
  s.object<IntegrationsStatusResponse>(
    {
      provider: s.string(),
      isConnected: s.boolean(),
      _keysMap: {
        isConnected: "is_connected",
      },
    },
    { additionalProperties: s.json() },
  );
