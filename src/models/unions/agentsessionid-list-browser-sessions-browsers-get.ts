import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type AgentsessionidListBrowserSessionsBrowsersGet = string;

export const agentsessionidListBrowserSessionsBrowsersGetSchema: Schema<AgentsessionidListBrowserSessionsBrowsersGet> =
  s.of<AgentsessionidListBrowserSessionsBrowsersGet>(s.union([s.string()]));
