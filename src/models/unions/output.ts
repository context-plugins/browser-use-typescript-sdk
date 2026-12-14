import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Output = unknown;

export const outputSchema: Schema<Output> = s.of<Output>(s.union([s.unknown()]));
