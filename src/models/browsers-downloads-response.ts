import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { browserDownloadFileSchema, type BrowserDownloadFile } from "./browser-download-file.js";

export type BrowsersDownloadsResponse = {
  /** List of files downloaded by the browser */
  files: BrowserDownloadFile[];
  /** Cursor for the next page. Pass as the `cursor` query parameter to fetch the next page. */
  nextCursor?: string;
  /** Whether there are more files beyond this page. @default false */
  hasMore?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsersDownloadsResponseSchema: Schema<BrowsersDownloadsResponse> =
  s.object<BrowsersDownloadsResponse>(
    {
      files: s.array(s.lazy(() => browserDownloadFileSchema)),
      nextCursor: s.optional(s.string()),
      hasMore: s.defaulted(s.boolean(), false),
    },
    { additionalProperties: s.json() },
  );
