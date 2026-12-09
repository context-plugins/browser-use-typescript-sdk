import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  browserSessionItemViewInternalSchema,
  browserSessionItemViewSchema,
  type BrowserSessionItemView,
} from "./browser-session-item-view.js";

export type BrowsersResponse = {
  /** List of browser session views for the current page */
  items: BrowserSessionItemView[];
  /** Total number of items in the list */
  totalItems: number;
  /** Page number */
  pageNumber: number;
  /** Number of items per page */
  pageSize: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const browsersResponseProperties: s.Shape<BrowsersResponse> = {
  items: s.array(s.lazy(() => browserSessionItemViewInternalSchema)),
  totalItems: s.int(),
  pageNumber: s.int(),
  pageSize: s.int(),
};

export const browsersResponseInternalSchema: Schema<BrowsersResponse> = s.object<BrowsersResponse>(
  browsersResponseProperties,
  { additionalProperties: s.json() },
);

export const browsersResponseSchema: Schema<BrowsersResponse> = s.lazySchema(() =>
  s.object<BrowsersResponse>(
    {
      ...browsersResponseProperties,
      items: s.array(s.lazy(() => browserSessionItemViewSchema)),
    },
    { additionalProperties: s.json() },
  ),
);
