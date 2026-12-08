import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { matchOptionStartswithSchema, type MatchOptionStartswith } from "./match-option-startswith.js";
import {
  nameListBillEstimateLineItemsFilterSchema,
  type NameListBillEstimateLineItemsFilter,
} from "./name-list-bill-estimate-line-items-filter.js";

export type ListBillEstimateLineItemsFilter = {
  /** The name of the filter attribute. */
  name: NameListBillEstimateLineItemsFilter;
  /** The values to filter by. */
  values: string[];
  /** The match option for the filter (e.g., equals, contains). */
  matchOption?: MatchOptionStartswith;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listBillEstimateLineItemsFilterSchema: Schema<ListBillEstimateLineItemsFilter> =
  s.object<ListBillEstimateLineItemsFilter>(
    {
      name: nameListBillEstimateLineItemsFilterSchema,
      values: s.array(s.string()),
      matchOption: s.optional(s.lazy(() => matchOptionStartswithSchema)),
    },
    { additionalProperties: s.json() },
  );
