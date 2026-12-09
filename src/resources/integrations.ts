import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import type { Schema } from "../core/validation/schema.js";
import { httpValidationErrorSchema, type HttpValidationError } from "../models/http-validation-error.js";
import {
  integrationsAuthorizeResponseSchema,
  type IntegrationsAuthorizeResponse,
} from "../models/integrations-authorize-response.js";
import {
  integrationsCategoriesResponseSchema,
  type IntegrationsCategoriesResponse,
} from "../models/integrations-categories-response.js";
import {
  integrationsResponseDisconnectIntegrationIntegrationsProviderDeleteSchema,
  type IntegrationsResponseDisconnectIntegrationIntegrationsProviderDelete,
} from "../models/integrations-response-disconnect-integration-integrations-provider-delete.js";
import { integrationsResponseSchema, type IntegrationsResponse } from "../models/integrations-response.js";
import {
  integrationsStatusResponseSchema,
  type IntegrationsStatusResponse,
} from "../models/integrations-status-response.js";
import type { Servers } from "../servers.js";

export class Integrations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * authorize_integration_integrations__provider__authorize_post
   *
   * @remarks
   * Get the OAuth redirect URL for connecting an integration.
   *
   * The client opens the returned URL in a web auth session and polls
   * `/integrations/{provider}/status` once the flow lands back on the callback path. The URL is
   * Composio-hosted; no redirect URI is registered per client.
   *
   * @returns Successful Response
   *
   * @throws {@link Integrations.AuthorizeIntegrationIntegrationsProviderAuthorizePostError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link BrowserUseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  authorizeIntegrationIntegrationsProviderAuthorizePost(
    request: Integrations.AuthorizeIntegrationIntegrationsProviderAuthorizePostRequest,
    options?: RequestOptions,
  ): ApiPromise<
    IntegrationsAuthorizeResponse,
    Integrations.AuthorizeIntegrationIntegrationsProviderAuthorizePostError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/integrations/{provider}/authorize"),
        auth: this.#auth.apiKeyHeader,
        pathParams: [{ name: "provider", value: request.provider, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: integrationsAuthorizeResponseSchema },
        errorFactory: Integrations.AuthorizeIntegrationIntegrationsProviderAuthorizePostError,
      },
      options,
    );
  }

  /**
   * disconnect_integration_integrations__provider__delete
   *
   * @remarks
   * Disconnect an integration for this project.
   *
   * Deliberately NOT gated like `authorize` above: a restricted project must still be able to tear
   * down a connection it already has.
   *
   * @returns Successful Response
   *
   * @throws {@link Integrations.DisconnectIntegrationIntegrationsProviderDeleteError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link BrowserUseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  disconnectIntegrationIntegrationsProviderDelete(
    request: Integrations.DisconnectIntegrationIntegrationsProviderDeleteRequest,
    options?: RequestOptions,
  ): ApiPromise<
    IntegrationsResponseDisconnectIntegrationIntegrationsProviderDelete,
    Integrations.DisconnectIntegrationIntegrationsProviderDeleteError
  > {
    return this.#rawClient.execute(
      {
        method: "DELETE",
        urlTemplate: this.#servers.default("/integrations/{provider}"),
        auth: this.#auth.apiKeyHeader,
        pathParams: [{ name: "provider", value: request.provider, schema: s.string() }],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: {
          kind: "json",
          schema: integrationsResponseDisconnectIntegrationIntegrationsProviderDeleteSchema,
        },
        errorFactory: Integrations.DisconnectIntegrationIntegrationsProviderDeleteError,
      },
      options,
    );
  }

  /**
   * get_connection_status_integrations__provider__status_get
   *
   * @remarks
   * Check whether this project has connected a specific provider.
   *
   * Poll this after opening the authorize URL to learn when OAuth completed.
   *
   * @returns Successful Response
   *
   * @throws {@link Integrations.GetConnectionStatusIntegrationsProviderStatusGetError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link BrowserUseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  getConnectionStatusIntegrationsProviderStatusGet(
    request: Integrations.GetConnectionStatusIntegrationsProviderStatusGetRequest,
    options?: RequestOptions,
  ): ApiPromise<
    IntegrationsStatusResponse,
    Integrations.GetConnectionStatusIntegrationsProviderStatusGetError
  > {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/integrations/{provider}/status"),
        auth: this.#auth.apiKeyHeader,
        pathParams: [{ name: "provider", value: request.provider, schema: s.string() }],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: integrationsStatusResponseSchema },
        errorFactory: Integrations.GetConnectionStatusIntegrationsProviderStatusGetError,
      },
      options,
    );
  }

  /**
   * list_categories_integrations_categories_get
   *
   * @remarks
   * Get all integration categories, for filtering the list above.
   *
   * @returns Successful Response
   *
   * @throws {@link Integrations.ListCategoriesIntegrationsCategoriesGetError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link BrowserUseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listCategoriesIntegrationsCategoriesGet(
    options?: RequestOptions,
  ): ApiPromise<IntegrationsCategoriesResponse, Integrations.ListCategoriesIntegrationsCategoriesGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/integrations/categories"),
        auth: this.#auth.apiKeyHeader,
        pathParams: [],
        query: [],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: integrationsCategoriesResponseSchema },
        errorFactory: Integrations.ListCategoriesIntegrationsCategoriesGetError,
      },
      options,
    );
  }

  /**
   * list_integrations_integrations_get
   *
   * @remarks
   * List available integrations with this project's connection status.
   *
   * `is_connected` is resolved per integration, so a client can render the whole catalogue and the
   * connected subset from this one call. `connected_only` is what a "my integrations" view reads —
   * including on a restricted project, which cannot connect anything but can still remove what it
   * already has.
   *
   * @returns Successful Response
   *
   * @throws {@link Integrations.ListIntegrationsIntegrationsGetError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link BrowserUseError} when no usable response was produced: a connection failure, a
   * timeout, a body that would not decode, a value that would not encode, or a credential that
   * could not be obtained
   */
  listIntegrationsIntegrationsGet(
    request: Integrations.ListIntegrationsIntegrationsGetRequest = {},
    options?: RequestOptions,
  ): ApiPromise<IntegrationsResponse, Integrations.ListIntegrationsIntegrationsGetError> {
    return this.#rawClient.execute(
      {
        method: "GET",
        urlTemplate: this.#servers.default("/integrations"),
        auth: this.#auth.apiKeyHeader,
        pathParams: [],
        query: [
          { name: "limit", value: request.limit, schema: s.optional(s.int()) },
          { name: "offset", value: request.offset, schema: s.defaulted(s.int(), 0) },
          { name: "search", value: request.search, schema: s.optional(s.string()) },
          { name: "popular_only", value: request.popularOnly, schema: s.defaulted(s.boolean(), false) },
          { name: "connected_only", value: request.connectedOnly, schema: s.defaulted(s.boolean(), false) },
        ],
        headers: [],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: integrationsResponseSchema },
        errorFactory: Integrations.ListIntegrationsIntegrationsGetError,
      },
      options,
    );
  }
}

export namespace Integrations {
  export type AuthorizeIntegrationIntegrationsProviderAuthorizePostRequest = {
    provider: string;
  };

  export class AuthorizeIntegrationIntegrationsProviderAuthorizePostError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<AuthorizeIntegrationIntegrationsProviderAuthorizePostError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type DisconnectIntegrationIntegrationsProviderDeleteRequest = {
    provider: string;
  };

  export class DisconnectIntegrationIntegrationsProviderDeleteError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<DisconnectIntegrationIntegrationsProviderDeleteError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type GetConnectionStatusIntegrationsProviderStatusGetRequest = {
    provider: string;
  };

  export class GetConnectionStatusIntegrationsProviderStatusGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<GetConnectionStatusIntegrationsProviderStatusGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export class ListCategoriesIntegrationsCategoriesGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ListCategoriesIntegrationsCategoriesGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }

  export type ListIntegrationsIntegrationsGetRequest = {
    /** Maximum number of results */
    limit?: number;
    /** Number of results to skip @default 0 */
    offset?: number;
    /** Filter by name, description or provider */
    search?: string;
    /** Only return popular integrations @default false */
    popularOnly?: boolean;
    /** Only return integrations this project has connected @default false */
    connectedOnly?: boolean;
  };

  export const listIntegrationsIntegrationsGetRequestSchema: Schema<ListIntegrationsIntegrationsGetRequest> =
    s.lazySchema(() =>
      s.object<ListIntegrationsIntegrationsGetRequest>({
        limit: s.optional(s.int().check(s.gte(1))),
        offset: s.defaulted(s.int().check(s.gte(0)), 0),
        search: s.optional(s.string()),
        popularOnly: s.defaulted(s.boolean(), false),
        connectedOnly: s.defaulted(s.boolean(), false),
      }),
    );

  export class ListIntegrationsIntegrationsGetError extends ApiError {
    declare readonly payload: Declared<"httpValidationError", HttpValidationError> | Undeclared;

    static readonly errors: ErrorDecoders<ListIntegrationsIntegrationsGetError> = [
      { on: 422, kind: "httpValidationError", decode: { kind: "json", schema: httpValidationErrorSchema } },
    ];
  }
}
