import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserDownloadFileSchema, type BrowserDownloadFile } from "./browser-download-file.js";

export type WorkspaceFileListResponse = {
  files: BrowserDownloadFile[];
  nextCursor?: string;
  /** @default false */
  hasMore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const workspaceFileListResponseSchema: Schema<WorkspaceFileListResponse> =
  s.object<WorkspaceFileListResponse>(
    {
      files: s.array(s.lazy(() => browserDownloadFileSchema)),
      nextCursor: s.optional(s.string()),
      hasMore: s.defaulted(s.boolean(), false),
    },
    { additionalProperties: s.json() },
  );
