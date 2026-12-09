import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modelSchema, type Model } from "./model.js";
import {
  runBrowserSettingsInternalSchema,
  runBrowserSettingsSchema,
  type RunBrowserSettings,
} from "./run-browser-settings.js";
import {
  runJudgeSettingsInternalSchema,
  runJudgeSettingsSchema,
  type RunJudgeSettings,
} from "./run-judge-settings.js";
import { secretBindingInternalSchema, secretBindingSchema, type SecretBinding } from "./secret-binding.js";
import { maxCostUsdInternalSchema, maxCostUsdSchema, type MaxCostUsd } from "./unions/max-cost-usd.js";

export type RunCreateRequest = {
  task: string;
  /** Optional JSON Schema for the final output (API runs only). */
  outputSchema?: Record<string, unknown>;
  model?: Model;
  /**
   * Optional provider-native request parameters for the selected model, written with the provider's
   * own field names and values and forwarded unchanged (e.g. {"reasoning": {"effort": "high"}} for
   * OpenAI, {"thinking": {"type": "adaptive"}} for Anthropic, {"thinkingConfig": {"thinkingLevel":
   * "high"}} for Google). Supported paths and values are per-model; an unsupported path, value, or
   * a model that accepts no parameters at all is rejected with 422. Omitting this field applies the
   * model's default parameters (gpt-6-luna defaults to {"reasoning": {"effort": "high"}}); passing
   * {} opts out of that default and leaves the provider's own defaults in place.
   */
  modelParams?: Record<string, unknown>;
  sessionId?: string;
  workspaceId?: string;
  browserSettings?: RunBrowserSettings;
  /**
   * Seconds the session's browser stays open after its last run, so a follow-up run reuses the same
   * page, never past the browser's 4 h lifetime. Default 120. Follow-up runs inherit the session's
   * value; send a new value to change it or null to restore the default. Kept time is billed as
   * browser time. Ignored (always 120) for free-tier and Zero Data Retention projects.
   */
  keepAlive?: number;
  /**
   * If true, provisions a persistent temporary email inbox (via AgentMail) for the run workspace.
   * The agent receives the email address in its context and can send, receive, read, and reply to
   * email. Set false to disable AgentMail for this run.
   *
   * @default false
   */
  agentmail?: boolean;
  agentcardWalletId?: string;
  stripeLinkConnectionId?: string;
  agenticAutofillGrantId?: string;
  attachedFileIds?: string[];
  /**
   * Credentials this run may use without ever seeing them. The agent can ask the server to type a
   * binding by alias on one of its allowed domains; it cannot read the value. Bindings are not
   * persisted past the run.
   */
  secretBindings?: SecretBinding[];
  /**
   * A 1Password vault id whose items become typed secrets for this run. The project's connected
   * 1Password integration is resolved server-side; no per-item ids are needed.
   */
  opVaultId?: string;
  /**
   * Hosts every credential from opVaultId may be typed into, e.g. ["amazon.com"]. Omit to derive
   * each item's hosts from its own 1Password website entries; items with no website are then
   * skipped and reported in skippedVaultItems. A host covers its subdomains, so 1Password's
   * ExactDomain autofill setting is not honored either way.
   */
  opVaultAllowedDomains?: string[];
  judge?: RunJudgeSettings;
  maxCostUsd?: MaxCostUsd;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const runCreateRequestProperties: s.Shape<RunCreateRequest> = {
  task: s.string(),
  outputSchema: s.optional(s.record(s.string(), s.unknown())),
  model: s.optional(s.lazy(() => modelSchema)),
  modelParams: s.optional(s.record(s.string(), s.unknown())),
  sessionId: s.optional(s.string()),
  workspaceId: s.optional(s.string()),
  browserSettings: s.optional(s.lazy(() => runBrowserSettingsInternalSchema)),
  keepAlive: s.optional(s.int()),
  agentmail: s.defaulted(s.boolean(), false),
  agentcardWalletId: s.optional(s.string()),
  stripeLinkConnectionId: s.optional(s.string()),
  agenticAutofillGrantId: s.optional(s.string()),
  attachedFileIds: s.optional(s.array(s.string())),
  secretBindings: s.optional(s.array(s.lazy(() => secretBindingInternalSchema))),
  opVaultId: s.optional(s.string()),
  opVaultAllowedDomains: s.optional(s.array(s.string())),
  judge: s.optional(s.lazy(() => runJudgeSettingsInternalSchema)),
  maxCostUsd: s.optional(s.lazy(() => maxCostUsdInternalSchema)),
};

export const runCreateRequestInternalSchema: Schema<RunCreateRequest> = s.object<RunCreateRequest>(
  runCreateRequestProperties,
  { additionalProperties: s.json() },
);

export const runCreateRequestSchema: Schema<RunCreateRequest> = s.lazySchema(() =>
  s.object<RunCreateRequest>(
    {
      ...runCreateRequestProperties,
      task: s.string().check(s.minLength(1)),
      browserSettings: s.optional(s.lazy(() => runBrowserSettingsSchema)),
      keepAlive: s.optional(s.int().check(s.gte(120), s.lte(14400))),
      attachedFileIds: s.optional(s.array(s.string()).check(s.maxLength(20))),
      secretBindings: s.optional(s.array(s.lazy(() => secretBindingSchema)).check(s.maxLength(20))),
      opVaultId: s.optional(s.string().check(s.maxLength(64))),
      judge: s.optional(s.lazy(() => runJudgeSettingsSchema)),
      maxCostUsd: s.optional(s.lazy(() => maxCostUsdSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
