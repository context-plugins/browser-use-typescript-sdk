import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspaceCreateRequest = {
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspaceCreateRequestProperties: s.Shape<WorkspaceCreateRequest> = {
  name: s.optional(s.string()),
};

export const workspaceCreateRequestInternalSchema: Schema<WorkspaceCreateRequest> =
  s.object<WorkspaceCreateRequest>(workspaceCreateRequestProperties, { additionalProperties: s.json() });

export const workspaceCreateRequestSchema: Schema<WorkspaceCreateRequest> = s.lazySchema(() =>
  s.object<WorkspaceCreateRequest>(
    {
      ...workspaceCreateRequestProperties,
      name: s.optional(s.string().check(s.maxLength(100))),
    },
    { additionalProperties: s.json() },
  ),
);
