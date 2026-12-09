import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BrowsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGet = {
  /** @default "Session not found" */
  detail?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const browsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGetSchema: Schema<BrowsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGet> =
  s.object<BrowsersDownloads404ErrorListBrowserSessionDownloadsBrowsersSessionIdDownloadsGet>(
    {
      detail: s.defaulted(s.string(), "Session not found"),
    },
    { additionalProperties: s.json() },
  );
