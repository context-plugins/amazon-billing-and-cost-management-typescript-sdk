import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ListCustomLineItemsFilter = {
  /** A list of custom line items to retrieve information. */
  names?: string[];
  /** The billing group Amazon Resource Names (ARNs) to retrieve information. */
  billingGroups?: string[];
  /** A list of custom line item ARNs to retrieve information. */
  arns?: string[];
  /** The Amazon Web Services accounts in which this custom line item will be applied to. */
  accountIds?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCustomLineItemsFilterSchema: Schema<ListCustomLineItemsFilter> =
  s.object<ListCustomLineItemsFilter>(
    {
      names: s.optional(s.array(s.string())),
      billingGroups: s.optional(s.array(s.string())),
      arns: s.optional(s.array(s.string())),
      accountIds: s.optional(s.array(s.string())),
      _keysMap: {
        names: "Names",
        billingGroups: "BillingGroups",
        arns: "Arns",
        accountIds: "AccountIds",
      },
    },
    { additionalProperties: s.json() },
  );
