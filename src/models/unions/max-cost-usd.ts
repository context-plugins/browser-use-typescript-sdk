import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type MaxCostUsd = string | number;

export const maxCostUsdInternalSchema: Schema<MaxCostUsd> = s.of<MaxCostUsd>(
  s.union([s.string(), s.float64()]),
);

export const maxCostUsdSchema: Schema<MaxCostUsd> = s.lazySchema(() =>
  s.of<MaxCostUsd>(
    s.union([s.string().check(s.pattern("^(?!^[-+.]*$)[+-]?0*\\d*\\.?\\d*$")), s.float64().check(s.gt(0))]),
  ),
);
