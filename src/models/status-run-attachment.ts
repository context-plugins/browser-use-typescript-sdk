import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** "pending" | "uploaded". */
export const StatusRunAttachment = {
  Pending: "pending",
  Uploaded: "uploaded",
} as const;
export type StatusRunAttachment =
  | (typeof StatusRunAttachment)[keyof typeof StatusRunAttachment]
  | (string & {});

export const statusRunAttachmentSchema: EnumSchema<StatusRunAttachment> =
  s.enumOf<StatusRunAttachment>(StatusRunAttachment);
