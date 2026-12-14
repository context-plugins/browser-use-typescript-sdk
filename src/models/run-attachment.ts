import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { statusRunAttachmentSchema, type StatusRunAttachment } from "./status-run-attachment.js";

export type RunAttachment = {
  id: string;
  /** Filename shown to the user, e.g. "data.csv". */
  name: string;
  contentType: string;
  sizeBytes: number;
  /** "pending" | "uploaded". */
  status: StatusRunAttachment;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const runAttachmentSchema: Schema<RunAttachment> = s.object<RunAttachment>(
  {
    id: s.string(),
    name: s.string(),
    contentType: s.string(),
    sizeBytes: s.int(),
    status: statusRunAttachmentSchema,
  },
  { additionalProperties: s.json() },
);
