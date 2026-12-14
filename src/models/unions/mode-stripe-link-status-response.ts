import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";
import {
  modeBrowserUsePublicApiV4WalletsApiSchema,
  type ModeBrowserUsePublicApiV4WalletsApi,
} from "../mode-browser-use-public-api-v4-wallets-api.js";

export type ModeStripeLinkStatusResponse = ModeBrowserUsePublicApiV4WalletsApi;

export const modeStripeLinkStatusResponseSchema: Schema<ModeStripeLinkStatusResponse> =
  s.of<ModeStripeLinkStatusResponse>(s.union([s.lazy(() => modeBrowserUsePublicApiV4WalletsApiSchema)]));
