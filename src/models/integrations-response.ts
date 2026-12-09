import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { integrationResponseSchema, type IntegrationResponse } from "./integration-response.js";

export type IntegrationsResponse = {
  integrations: IntegrationResponse[];
  total: number;
  limit: number;
  offset: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationsResponseSchema: Schema<IntegrationsResponse> = s.object<IntegrationsResponse>(
  {
    integrations: s.array(s.lazy(() => integrationResponseSchema)),
    total: s.int(),
    limit: s.int(),
    offset: s.int(),
  },
  { additionalProperties: s.json() },
);
