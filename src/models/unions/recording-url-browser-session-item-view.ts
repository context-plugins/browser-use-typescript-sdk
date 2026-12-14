import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

/**
 * Presigned URL to download the session recording. Only populated on `GET /api/v2/browsers/{id}`;
 * always `null` in list responses.
 */
export type RecordingUrlBrowserSessionItemView = string;

export const recordingUrlBrowserSessionItemViewSchema: Schema<RecordingUrlBrowserSessionItemView> =
  s.of<RecordingUrlBrowserSessionItemView>(s.union([s.string()]));
