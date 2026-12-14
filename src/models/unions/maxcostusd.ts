import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Maxcostusd = string | number;

export const maxcostusdInternalSchema: Schema<Maxcostusd> = s.of<Maxcostusd>(
  s.union([s.string(), s.float64()]),
);

export const maxcostusdSchema: Schema<Maxcostusd> = s.lazySchema(() =>
  s.of<Maxcostusd>(
    s.union([s.string().check(s.pattern("^(?!^[-+.]*$)[+-]?0*\\d*\\.?\\d*$")), s.float64().check(s.gt(0))]),
  ),
);
