import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  resourceTypeInvoiceSummariesSelectorSchema,
  type ResourceTypeInvoiceSummariesSelector,
} from "./resource-type-invoice-summaries-selector.js";

export type InvoiceSummariesSelector = {
  /** The query identifier type (INVOICE_ID or ACCOUNT_ID). */
  resourceType: ResourceTypeInvoiceSummariesSelector;
  /** The value of the query identifier. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const invoiceSummariesSelectorSchema: Schema<InvoiceSummariesSelector> =
  s.object<InvoiceSummariesSelector>(
    {
      resourceType: resourceTypeInvoiceSummariesSelectorSchema,
      value: s.string(),
      _keysMap: {
        resourceType: "ResourceType",
        value: "Value",
      },
    },
    { additionalProperties: s.json() },
  );
