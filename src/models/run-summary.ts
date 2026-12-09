import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusSchema, type Status } from "./status.js";

export type RunSummary = {
  id: string;
  task: string;
  title: string;
  model: string;
  modelParams?: Record<string, unknown>;
  contextLimit: number;
  status: Status;
  result: string;
  output?: unknown;
  outputSchema?: Record<string, unknown>;
  error: string;
  sessionId: string;
  workspaceId: string;
  attachedFileIds?: string[];
  judgement?: Record<string, unknown>;
  totalInputTokens: number;
  totalOutputTokens: number;
  totalCostUsd: string;
  createdAt: Date;
  updatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runSummarySchema: Schema<RunSummary> = s.object<RunSummary>(
  {
    id: s.string(),
    task: s.string(),
    title: s.string(),
    model: s.string(),
    modelParams: s.optional(s.record(s.string(), s.unknown())),
    contextLimit: s.int(),
    status: statusSchema,
    result: s.string(),
    output: s.optional(s.unknown()),
    outputSchema: s.optional(s.record(s.string(), s.unknown())),
    error: s.string(),
    sessionId: s.string(),
    workspaceId: s.string(),
    attachedFileIds: s.optional(s.array(s.string())),
    judgement: s.optional(s.record(s.string(), s.unknown())),
    totalInputTokens: s.int(),
    totalOutputTokens: s.int(),
    totalCostUsd: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
  },
  { additionalProperties: s.json() },
);
