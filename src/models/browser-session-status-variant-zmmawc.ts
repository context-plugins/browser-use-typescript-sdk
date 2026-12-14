import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Current status of the session (active/stopped) */
export const BrowserSessionStatusVariantZmmawc = {
  Active: "active",
  Stopped: "stopped",
} as const;
export type BrowserSessionStatusVariantZmmawc =
  | (typeof BrowserSessionStatusVariantZmmawc)[keyof typeof BrowserSessionStatusVariantZmmawc]
  | (string & {});

export const browserSessionStatusVariantZmmawcSchema: EnumSchema<BrowserSessionStatusVariantZmmawc> =
  s.enumOf<BrowserSessionStatusVariantZmmawc>(BrowserSessionStatusVariantZmmawc);
