import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntegrationsResponseDisconnectIntegrationIntegrationsProviderDelete = {
  success: boolean;
  provider: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationsResponseDisconnectIntegrationIntegrationsProviderDeleteSchema: Schema<IntegrationsResponseDisconnectIntegrationIntegrationsProviderDelete> =
  s.object<IntegrationsResponseDisconnectIntegrationIntegrationsProviderDelete>(
    {
      success: s.boolean(),
      provider: s.string(),
    },
    { additionalProperties: s.json() },
  );
