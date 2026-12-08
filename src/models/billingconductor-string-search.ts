import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type BillingconductorStringSearch = {
  /** The search option to be applied when performing the string search. @default "STARTS_WITH" */
  searchOption?: "STARTS_WITH";
  /** The value to search for within the specified string field. */
  searchValue: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const billingconductorStringSearchSchema: Schema<BillingconductorStringSearch> =
  s.object<BillingconductorStringSearch>(
    {
      searchOption: s.defaulted(s.literal("STARTS_WITH"), "STARTS_WITH"),
      searchValue: s.string(),
      _keysMap: {
        searchOption: "SearchOption",
        searchValue: "SearchValue",
      },
    },
    { additionalProperties: s.json() },
  );
