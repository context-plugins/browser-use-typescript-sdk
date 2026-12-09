import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type WorkspaceUpdateRequest = {
  name?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const workspaceUpdateRequestProperties: s.Shape<WorkspaceUpdateRequest> = {
  name: s.optional(s.string()),
};

export const workspaceUpdateRequestInternalSchema: Schema<WorkspaceUpdateRequest> =
  s.object<WorkspaceUpdateRequest>(workspaceUpdateRequestProperties, { additionalProperties: s.json() });

export const workspaceUpdateRequestSchema: Schema<WorkspaceUpdateRequest> = s.lazySchema(() =>
  s.object<WorkspaceUpdateRequest>(
    {
      ...workspaceUpdateRequestProperties,
      name: s.optional(s.string().check(s.maxLength(100))),
    },
    { additionalProperties: s.json() },
  ),
);
