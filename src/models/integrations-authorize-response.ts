import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type IntegrationsAuthorizeResponse = {
  redirectUrl: string;
  provider: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const integrationsAuthorizeResponseSchema: Schema<IntegrationsAuthorizeResponse> =
  s.object<IntegrationsAuthorizeResponse>(
    {
      redirectUrl: s.string(),
      provider: s.string(),
      _keysMap: {
        redirectUrl: "redirect_url",
      },
    },
    { additionalProperties: s.json() },
  );
